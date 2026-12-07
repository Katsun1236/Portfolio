export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const body = await request.json();
    const { name, email, subject, message, website } = body || {};

    if (website) {
      return json({ success: true, message: 'Email envoyé !' }, 200);
    }

    if (!name || !email || !message) {
      return json({ error: 'Champs requis manquants' }, 400);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return json({ error: 'Email invalide' }, 400);
    }

    const apiKey = env.RESEND_API_KEY;
    const toEmail = env.CONTACT_TO_EMAIL || env.CONTACT_EMAIL || 'contact@b-impact.be';
    const fromEmail = env.RESEND_FROM_EMAIL || env.SMTP_FROM || 'B-Impact Studio <onboarding@resend.dev>';

    if (!apiKey) {
      return json(
        { error: 'Configuration email manquante sur Cloudflare (RESEND_API_KEY).' },
        500
      );
    }

    const sendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `B-Impact Studio — Message de ${name}`,
        html: `
          <h2>Nouveau message</h2>
          <p><strong>${escapeHtml(name)}</strong> (${escapeHtml(email)})</p>
          <p>Sujet : ${escapeHtml(subject || 'Non spécifié')}</p>
          <hr>
          <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
        `,
      }),
    });

    if (!sendRes.ok) {
      const errText = await sendRes.text();
      return json({ error: `Erreur Resend: ${errText}` }, 502);
    }

    // Accusé de réception au client
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [email],
        subject: 'Confirmation — B-Impact Studio',
        html: `<h2>Merci ${escapeHtml(name)} !</h2><p>Nous avons reçu votre message et vous répondrons dans 48h.</p>`,
      }),
    });

    return json({ success: true, message: 'Email envoyé !' }, 200);
  } catch (error) {
    return json({ error: error.message || 'Erreur serveur' }, 500);
  }
}

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
