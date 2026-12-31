
document.addEventListener("DOMContentLoaded", () => {

    // Force the homepage to start at the top on refresh
    const isHomePage =
        window.location.pathname === "/" ||
        window.location.pathname.endsWith("/index.html");

    if (isHomePage) {
        window.history.scrollRestoration = "manual";

        window.history.replaceState(
            window.history.state,
            "",
            window.location.pathname + window.location.search
        );

        window.scrollTo(0, 0);

        requestAnimationFrame(() => {
            window.scrollTo(0, 0);
        });
    }

    // Handle internal navigation links
    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(link => {

        link.addEventListener("click", event => {

            const hash = link.getAttribute("href");

            if (!hash || hash === "#") return;

            const target = document.getElementById(
                decodeURIComponent(hash.substring(1))
            );

            if (!target) return;

            event.preventDefault();

            const newURL =
                window.location.pathname +
                window.location.search +
                hash;

            window.history.replaceState(
                window.history.state,
                "",
                newURL
            );

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

});
