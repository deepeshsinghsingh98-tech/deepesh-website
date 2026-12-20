document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. PAGE LOADER
    // =====================================

    const loader = document.querySelector(".page-loader");

    const hideLoader = () => {
        loader?.classList.add("loaded");
    };

    window.addEventListener("load", () => {
        setTimeout(hideLoader, 350);
    });

    setTimeout(hideLoader, 2200);


    // =====================================
    // 2. MAIN ELEMENTS
    // =====================================

    const header = document.querySelector(".site-header");
    const backTop = document.querySelector(".back-top");
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const hasFinePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;


    // =====================================
    // 3. SCROLL PROGRESS BAR
    // =====================================

    let progressBar = document.querySelector(".scroll-progress");

    if (!progressBar) {
        progressBar = document.createElement("div");
        progressBar.className = "scroll-progress";
        document.body.appendChild(progressBar);
    }

    Object.assign(progressBar.style, {
        position: "fixed",
        top: "0",
        left: "0",
        height: "3px",
        width: "0%",
        background: "linear-gradient(90deg, #2563eb, #60a5fa)",
        zIndex: "99999",
        pointerEvents: "none",
        transition: "width 0.1s linear"
    });


    // =====================================
    // 4. HEADER & SCROLL EFFECTS
    // =====================================

    const updateScrollUI = () => {

        const scrollY = window.scrollY;

        header?.classList.toggle("scrolled", scrollY > 25);

        backTop?.classList.toggle("visible", scrollY > 500);

        const totalHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = totalHeight > 0
            ? (scrollY / totalHeight) * 100
            : 0;

        progressBar.style.width = `${progress}%`;
    };

    window.addEventListener("scroll", updateScrollUI, {
        passive: true
    });

    updateScrollUI();


    // =====================================
    // 5. BACK TO TOP
    // =====================================

    backTop?.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });

    });


    // =====================================
    // 6. MOBILE NAVIGATION
    // =====================================

    menuToggle?.addEventListener("click", () => {

        const isOpen =
            menuToggle.getAttribute("aria-expanded") !== "true";

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        navLinks?.classList.toggle("open", isOpen);

        document.body.classList.toggle("menu-open", isOpen);

    });


    const closeMenu = () => {

        navLinks?.classList.remove("open");

        menuToggle?.setAttribute("aria-expanded", "false");

        document.body.classList.remove("menu-open");

    };


    navLinks?.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    // =====================================
    // 7. SMOOTH SCROLLING
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });

        });

    });


    // =====================================
    // 8. SCROLL REVEAL ANIMATIONS
    // =====================================

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        document.querySelectorAll(".reveal").forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        document.querySelectorAll(".reveal").forEach(element => {

            element.classList.add("visible");

        });

    }


    // =====================================
    // 9. ACTIVE NAVIGATION
    // =====================================

    if ("IntersectionObserver" in window) {

        const sections = document.querySelectorAll("main section[id]");

        const navItems = document.querySelectorAll(".nav-links a");

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        navItems.forEach(link => {

                            link.classList.toggle(
                                "active",
                                link.getAttribute("href") ===
                                `#${entry.target.id}`
                            );

                        });

                    }

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        sections.forEach(section => {

            sectionObserver.observe(section);

        });

    }


    // =====================================
    // 10. CURSOR GLOW
    // =====================================

    const glow = document.querySelector(".cursor-glow");

    if (glow && hasFinePointer && !prefersReducedMotion) {

        window.addEventListener("pointermove", event => {

            glow.style.left = `${event.clientX}px`;

            glow.style.top = `${event.clientY}px`;

        }, {
            passive: true
        });

    }


    // =====================================
    // 11. MAGNETIC BUTTONS
    // =====================================

    if (hasFinePointer && !prefersReducedMotion) {

        document.querySelectorAll(".magnetic").forEach(button => {

            button.addEventListener("pointermove", event => {

                const rect = button.getBoundingClientRect();

                const x = event.clientX - rect.left - rect.width / 2;

                const y = event.clientY - rect.top - rect.height / 2;

                button.style.transform =
                    `translate(${x * 0.08}px, ${y * 0.12}px)`;

            });

            button.addEventListener("pointerleave", () => {

                button.style.transform = "";

            });

        });

    }


    // =====================================
    // 12. 3D CARD TILT
    // =====================================

    if (hasFinePointer && !prefersReducedMotion) {

        const cards = document.querySelectorAll(
            ".content-card, .video-card, .social-card, .journey-card, .explore-card"
        );

        cards.forEach(card => {

            card.style.transformStyle = "preserve-3d";

            card.style.transition =
                "transform 0.18s ease-out";

            card.addEventListener("pointermove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;

                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;

                const centerY = rect.height / 2;

                const rotateY =
                    ((x - centerX) / centerX) * 5;

                const rotateX =
                    ((centerY - y) / centerY) * 5;

                card.style.transform =
                    `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;

            });

            card.addEventListener("pointerleave", () => {

                card.style.transform = "";

            });

        });

    }


    // =====================================
    // 13. HERO 3D PARALLAX
    // =====================================

    const heroArt = document.querySelector(".hero-art");

    if (heroArt && hasFinePointer && !prefersReducedMotion) {

        heroArt.addEventListener("pointermove", event => {

            const rect = heroArt.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width;

            const y = (event.clientY - rect.top) / rect.height;

            const rotateY = (x - 0.5) * 16;

            const rotateX = (0.5 - y) * 16;

            heroArt.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        });

        heroArt.addEventListener("pointerleave", () => {

            heroArt.style.transform =
                "perspective(1000px) rotateX(0deg) rotateY(0deg)";

        });

    }


    // =====================================
    // 14. KEYBOARD ACCESSIBILITY
    // =====================================

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });


    // =====================================
    // 15. PAGE READY
    // =====================================

    document.documentElement.classList.add("js-loaded");

    console.log(
        "%cDEEPESH KUMAR",
        "font-size:22px;font-weight:bold;color:#60a5fa;"
    );

    console.log(
        "%cThink Beyond. Explore More.",
        "font-size:13px;color:#888;"
    );

});
