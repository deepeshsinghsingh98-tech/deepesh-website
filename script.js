document.addEventListener("DOMContentLoaded", () => {
    const loader = document.querySelector(".page-loader");
    window.addEventListener("load", () => {
        window.setTimeout(() => loader?.classList.add("loaded"), 350);
    });
    // Fallback in case a browser delays the load event.
    window.setTimeout(() => loader?.classList.add("loaded"), 2200);

    const header = document.querySelector(".site-header");
    const backTop = document.querySelector(".back-top");
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    const updateScrollUI = () => {
        const y = window.scrollY;
        header?.classList.toggle("scrolled", y > 25);
        backTop?.classList.toggle("visible", y > 500);
    };
    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    menuToggle?.addEventListener("click", () => {
        const open = menuToggle.getAttribute("aria-expanded") !== "true";
        menuToggle.setAttribute("aria-expanded", String(open));
        navLinks?.classList.toggle("open", open);
        document.body.classList.toggle("menu-open", open);
    });
    navLinks?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle?.setAttribute("aria-expanded", "false");
            document.body.classList.remove("menu-open");
        });
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

    const sections = document.querySelectorAll("main section[id]");
    const navItems = document.querySelectorAll(".nav-links a");
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navItems.forEach(link => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
                });
            }
        });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));

    const glow = document.querySelector(".cursor-glow");
    if (glow && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        window.addEventListener("pointermove", event => {
            glow.style.left = `${event.clientX}px`;
            glow.style.top = `${event.clientY}px`;
        }, { passive: true });
    }

    document.querySelectorAll(".magnetic").forEach(button => {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        button.addEventListener("pointermove", event => {
            const rect = button.getBoundingClientRect();
            const x = event.clientX - rect.left - rect.width / 2;
            const y = event.clientY - rect.top - rect.height / 2;
            button.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px)`;
        });
        button.addEventListener("pointerleave", () => button.style.transform = "");
    });
});
