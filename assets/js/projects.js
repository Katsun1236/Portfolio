(function () {
    var allProjects = [];
    var currentList = [];
    var currentIndex = -1;
    var activeFilter = "ALL";
    var showAll = false;
    var INITIAL_GRID_COUNT = 4;

    function escapeHtml(str) {
        if (typeof str !== "string") return "";
        var div = document.createElement("div");
        div.textContent = str;
        return div.innerHTML;
    }

    function parseStack(stack) {
        if (!stack) return [];
        return stack.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    }

    function badgeClassFor(project) {
        if (project.category === "Dev") return "tag-badge--dev";
        if (project.category === "Tech") return "tag-badge--tech";
        return "tag-badge--crea";
    }

    function renderFeatured(project) {
        var el = document.createElement("article");
        el.className = "project-featured reveal is-visible";
        el.setAttribute("tabindex", "0");
        el.setAttribute("role", "button");
        el.setAttribute("aria-label", "Ouvrir le projet " + project.title);

        var tag = escapeHtml(project.tag || project.category);
        var title = escapeHtml(project.title);
        var desc = escapeHtml(project.short_description || "");
        var hasLink = project.link && project.link !== "#";
        var hasGithub = project.github && project.github !== "#";

        el.innerHTML =
            '<img src="' + escapeHtml(project.image) + '" alt="' + title + '" loading="eager">' +
            '<div class="project-featured-center-desc">' + desc + '</div>' +
            '<div class="project-featured-overlay">' +
                '<h3 class="project-featured-title">' + title + '</h3>' +
                '<div class="project-featured-meta">' +
                    '<span class="tag-badge tag-badge--glass">' + tag + '</span>' +
                    (hasGithub ? '<a href="' + escapeHtml(project.github) + '" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" aria-label="GitHub ' + title + '"><i class="fa-brands fa-github"></i></a>' : '') +
                    (hasLink ? '<a href="' + escapeHtml(project.link) + '" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" aria-label="Visiter ' + title + '"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>' : '') +
                '</div>' +
            '</div>';

        el.addEventListener("click", function () { openModalBySlug(project.slug); });
        el.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openModalBySlug(project.slug);
            }
        });
        return el;
    }

    function renderCard(project) {
        var el = document.createElement("article");
        el.className = "project-card reveal is-visible";
        el.setAttribute("tabindex", "0");
        el.setAttribute("role", "button");
        el.setAttribute("aria-label", "Voir le détail de " + project.title);

        var title = escapeHtml(project.title);
        var desc = escapeHtml(project.short_description || "");
        var tag = escapeHtml(project.tag || project.category);
        var badgeClass = badgeClassFor(project);
        var hasLink = project.link && project.link !== "#";
        var hasGithub = project.github && project.github !== "#";
        var icon = escapeHtml(project.icon || "fa-cube");
        var thumbHtml = project.image
            ? '<img src="' + escapeHtml(project.image) + '" alt="' + title + '" loading="lazy">'
            : '<div class="project-thumb-cover"><i class="fa-solid ' + icon + '"></i><strong>' + title + '</strong><span>' + tag + '</span></div>';

        el.innerHTML =
            '<div class="project-thumb">' +
                thumbHtml +
                '<div class="project-hover-veil">' + desc + '</div>' +
            '</div>' +
            '<div class="project-head">' +
                '<h3 class="project-title">' + title + '</h3>' +
                '<span class="tag-badge ' + badgeClass + '">' + tag + '</span>' +
            '</div>' +
            '<p class="project-desc">' + desc + '</p>' +
            '<div class="project-actions">' +
                (hasGithub ? '<a href="' + escapeHtml(project.github) + '" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" aria-label="Code GitHub"><i class="fa-brands fa-github"></i></a>' : '') +
                (hasLink ? '<a href="' + escapeHtml(project.link) + '" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" aria-label="Ouvrir en ligne"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>' : '') +
                '<span>Étude de cas &rarr;</span>' +
            '</div>';

        el.addEventListener("click", function () { openModalBySlug(project.slug); });
        el.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openModalBySlug(project.slug);
            }
        });
        return el;
    }

    function openModalBySlug(slug) {
        var idx = currentList.findIndex(function (p) { return p.slug === slug; });
        if (idx === -1) idx = 0;
        openModalAt(idx);
    }

    function openModalAt(idx) {
        if (!currentList.length) return;
        currentIndex = (idx + currentList.length) % currentList.length;
        var project = currentList[currentIndex];
        var modal = document.getElementById("project-modal");
        if (!modal) return;

        var imgEl = document.getElementById("modal-img");
        var thumbsEl = document.getElementById("modal-thumbs");
        var tagEl = document.getElementById("modal-tag");
        var titleEl = document.getElementById("modal-title");
        var descEl = document.getElementById("modal-desc");
        var stackEl = document.getElementById("modal-stack");
        var linkEl = document.getElementById("modal-link");
        var ghEl = document.getElementById("modal-github");
        var counterEl = document.getElementById("modal-counter");

        if (counterEl) counterEl.textContent = (currentIndex + 1) + " / " + currentList.length;

        var gallery = Array.isArray(project.gallery) && project.gallery.length
            ? project.gallery
            : (project.image ? [project.image] : []);

        var mediaWrap = modal.querySelector(".modal-media");
        if (mediaWrap) {
            if (imgEl && gallery[0]) {
                mediaWrap.style.display = "block";
                imgEl.src = gallery[0];
                imgEl.alt = project.title;
            } else {
                mediaWrap.style.display = "none";
            }
        }

        if (thumbsEl) {
            thumbsEl.innerHTML = "";
            if (gallery.length > 1) {
                gallery.forEach(function (src, i) {
                    var btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "modal-thumb-btn" + (i === 0 ? " is-active" : "");
                    btn.innerHTML = '<img src="' + escapeHtml(src) + '" alt="Aperçu ' + (i + 1) + '">';
                    btn.addEventListener("click", function () {
                        if (imgEl) imgEl.src = src;
                        thumbsEl.querySelectorAll(".modal-thumb-btn").forEach(function (b) { b.classList.remove("is-active"); });
                        btn.classList.add("is-active");
                    });
                    thumbsEl.appendChild(btn);
                });
            }
        }

        if (tagEl) {
            tagEl.textContent = project.tag || project.category;
            tagEl.className = "tag-badge " + badgeClassFor(project);
        }
        if (titleEl) titleEl.textContent = project.title;
        if (descEl) descEl.textContent = project.description || project.short_description || "";

        if (stackEl) {
            stackEl.innerHTML = "";
            parseStack(project.stack).forEach(function (tool) {
                var span = document.createElement("span");
                span.className = "stack-pill";
                span.textContent = tool;
                stackEl.appendChild(span);
            });
        }

        if (linkEl) {
            var hasLink = project.link && project.link !== "#";
            linkEl.href = hasLink ? project.link : "#";
            linkEl.style.display = hasLink ? "inline-flex" : "none";
            linkEl.innerHTML = escapeHtml(project.link_label || "Voir en ligne") + ' <i class="fa-solid fa-arrow-up-right-from-square"></i>';
        }

        if (ghEl) {
            var hasGh = project.github && project.github !== "#" && project.github !== project.link;
            ghEl.href = hasGh ? project.github : "#";
            ghEl.style.display = hasGh ? "inline-flex" : "none";
        }

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        var modal = document.getElementById("project-modal");
        if (!modal) return;
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    function updateFilterCounts() {
        document.querySelectorAll("[data-filter]").forEach(function (btn) {
            var cat = btn.getAttribute("data-filter");
            var label = btn.getAttribute("data-label") || btn.textContent.replace(/\s*\(\d+\)$/, "");
            btn.setAttribute("data-label", label);
            var n = cat === "ALL"
                ? allProjects.length
                : allProjects.filter(function (p) { return p.category === cat; }).length;
            btn.textContent = label + " (" + n + ")";
        });
    }

    function renderAll() {
        var featuredWrap = document.getElementById("featured-project");
        var gridWrap = document.getElementById("projects-grid");
        var countEl = document.getElementById("filter-count");
        var moreWrap = document.getElementById("view-more-wrap");
        var moreBtn = document.getElementById("view-more-btn");
        if (!gridWrap) return;

        var filtered = allProjects.filter(function (p) {
            if (activeFilter === "ALL") return true;
            return p.category === activeFilter;
        });

        currentList = filtered.slice();

        if (countEl) {
            countEl.textContent = filtered.length + " projet" + (filtered.length > 1 ? "s" : "");
        }

        if (featuredWrap) {
            featuredWrap.innerHTML = "";
            var feat = filtered.find(function (p) { return p.featured; });
            if (feat && activeFilter === "ALL") {
                featuredWrap.style.display = "block";
                featuredWrap.appendChild(renderFeatured(feat));
                filtered = filtered.filter(function (p) { return p.slug !== feat.slug; });
            } else {
                featuredWrap.style.display = "none";
            }
        }

        var visible = showAll ? filtered : filtered.slice(0, INITIAL_GRID_COUNT);
        gridWrap.innerHTML = "";
        visible.forEach(function (p) {
            gridWrap.appendChild(renderCard(p));
        });

        if (moreWrap && moreBtn) {
            if (filtered.length > INITIAL_GRID_COUNT) {
                moreWrap.style.display = "block";
                moreBtn.textContent = showAll ? "Réduire les projets" : "Voir plus de projets (" + (filtered.length - INITIAL_GRID_COUNT) + ")";
            } else {
                moreWrap.style.display = "none";
            }
        }
    }

    document.addEventListener("DOMContentLoaded", function () {
        var modal = document.getElementById("project-modal");
        if (modal) {
            var closeBtn = modal.querySelector(".modal-close");
            var prevBtn = document.getElementById("modal-prev");
            var nextBtn = document.getElementById("modal-next");
            if (closeBtn) closeBtn.addEventListener("click", closeModal);
            if (prevBtn) prevBtn.addEventListener("click", function () { openModalAt(currentIndex - 1); });
            if (nextBtn) nextBtn.addEventListener("click", function () { openModalAt(currentIndex + 1); });
            modal.addEventListener("click", function (e) {
                if (e.target === modal) closeModal();
            });
            document.addEventListener("keydown", function (e) {
                if (!modal.classList.contains("is-open")) return;
                if (e.key === "Escape") closeModal();
                if (e.key === "ArrowLeft") openModalAt(currentIndex - 1);
                if (e.key === "ArrowRight") openModalAt(currentIndex + 1);
            });
        }

        var moreBtn = document.getElementById("view-more-btn");
        if (moreBtn) {
            moreBtn.addEventListener("click", function () {
                showAll = !showAll;
                renderAll();
            });
        }

        document.querySelectorAll("[data-filter]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                activeFilter = btn.getAttribute("data-filter");
                showAll = false;
                document.querySelectorAll("[data-filter]").forEach(function (b) { b.classList.remove("is-active"); });
                btn.classList.add("is-active");
                renderAll();
            });
        });

        fetch("/content/projects.json")
            .then(function (res) { return res.json(); })
            .then(function (data) {
                allProjects = data.projects || [];
                updateFilterCounts();
                renderAll();
            })
            .catch(function (err) {
                console.error("Erreur chargement projets:", err);
            });
    });
})();
