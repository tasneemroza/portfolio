
/* Friendly cosmic developer */

document.addEventListener("DOMContentLoaded", function () {

    const astronaut = document.querySelector(".cosmic-developer");
    const bubble = document.querySelector(".astro-bubble");

    if (!astronaut || !bubble) return;

    // Welcome visitors
    astronaut.classList.add("greeting");
    bubble.textContent = "Hey, welcome!";

    setTimeout(function () {
        astronaut.classList.remove("greeting");
    }, 3500);

    // React to mouse and keyboard
    function greetVisitor() {
        bubble.textContent = "Let's build something!";
    }

    astronaut.addEventListener("mouseenter", greetVisitor);
    astronaut.addEventListener("focus", greetVisitor);

    // React to mobile taps
    astronaut.addEventListener("click", function () {
        bubble.textContent = "Thanks for stopping by!";
        astronaut.classList.add("greeting");

        setTimeout(function () {
            astronaut.classList.remove("greeting");
        }, 3000);
    });

});


/* Journey scroll animation */

document.addEventListener("DOMContentLoaded", function () {

    const items = document.querySelectorAll(".journey-item");

    if (!("IntersectionObserver" in window)) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.remove("journey-pending");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    items.forEach(function (item) {
        item.classList.add("journey-pending");
        observer.observe(item);
    });

});


/* Cosmic page navigation */

document.addEventListener("DOMContentLoaded", function () {

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    const overlay = document.createElement("div");

    overlay.className = "page-transition entering";
    overlay.setAttribute("aria-hidden", "true");

    document.body.appendChild(overlay);

    let navigating = false;

    document.addEventListener("click", function (event) {

        const link = event.target.closest("a[href]");

        if (!link || event.defaultPrevented) return;

        if (event.ctrlKey || event.metaKey ||
            event.shiftKey || event.altKey ||
            event.button !== 0) return;

        if (link.hasAttribute("download")) return;

        if (link.target && link.target !== "_self") return;

        const href = link.getAttribute("href");

        if (!/^(index|about|journey|projects|skills|certifications|contact|floorsense|people-counter|greenhouse|messaging|automation-testing|data-center)\.html(?:#.*)?$/i.test(href)) return;

        if (link.href === window.location.href) return;

        event.preventDefault();

        if (navigating) return;

        navigating = true;

        document.body.classList.add("page-leaving");

        overlay.className = "page-transition leaving";

        setTimeout(function () {
            window.location.href = link.href;
        }, 550);

    });

    window.addEventListener("pageshow", function (event) {

        if (event.persisted) {
            navigating = false;
            document.body.classList.remove("page-leaving");
            overlay.className = "page-transition entering";
        }

    });

});



// MOBILE NAVIGATION

document.addEventListener("DOMContentLoaded", function () {

    const nav = document.querySelector("nav");
    const links = document.querySelector(".nav-links");

    if (!nav || !links || nav.querySelector(".mobile-toggle")) return;

    links.id = "main-navigation";

    const toggle = document.createElement("button");

    toggle.className = "mobile-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Open navigation");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", links.id);

    toggle.innerHTML = "<span></span><span></span><span></span>";

    nav.insertBefore(toggle, links);

    function setMenu(isOpen) {
        nav.classList.toggle("menu-open", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    }

    toggle.addEventListener("click", function () {
        setMenu(!nav.classList.contains("menu-open"));
    });

    links.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            setMenu(false);
        });
    });

    document.addEventListener("click", function (event) {
        if (!nav.contains(event.target)) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") setMenu(false);
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) setMenu(false);
    });

});




// ===== COSMIC MOTION V2 =====

document.addEventListener("DOMContentLoaded", function () {

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    // Staggered scroll animations

    const cards = document.querySelectorAll(
        ".gallery-card, .skill-card, .cert-card, " +
        ".experience-card, .contact-card, " +
        ".coursework-card, .case-block"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries) {

                let delay = 0;

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) return;

                    entry.target.style.setProperty(
                        "--cosmic-delay",
                        delay + "ms"
                    );

                    entry.target.classList.add(
                        "cosmic-visible"
                    );

                    delay += 80;

                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.08 }
        );

        cards.forEach(function (card) {
            observer.observe(card);
        });
    }

    // Reading progress

    const progress = document.createElement("div");

    progress.className = "cosmic-progress";
    progress.setAttribute("aria-hidden", "true");

    document.body.appendChild(progress);

    function updateProgress() {

        const total =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const ratio = total > 0
            ? Math.min(1, Math.max(0, window.scrollY / total))
            : 0;

        progress.style.transform =
            "scaleX(" + ratio + ")";
    }

    window.addEventListener(
        "scroll", updateProgress, { passive: true }
    );

    window.addEventListener("resize", updateProgress);

    updateProgress();

    // Desktop-only cursor glow

    if (window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches) {

        const glow = document.createElement("div");

        glow.className = "cosmic-cursor";
        glow.setAttribute("aria-hidden", "true");

        document.body.appendChild(glow);

        document.addEventListener(
            "pointermove",
            function (event) {

                glow.style.opacity = "1";

                glow.style.transform =
                    "translate3d(" +
                    (event.clientX - 140) + "px," +
                    (event.clientY - 140) + "px,0)";
            },
            { passive: true }
        );

        document.documentElement.addEventListener(
            "pointerleave",
            function () {
                glow.style.opacity = "0";
            }
        );
    }

});

