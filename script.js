
document.addEventListener("DOMContentLoaded", () => {

    // Identify all website pages
    const currentPath = window.location.pathname;

    const websitePages = [
        "/",
        "/index.html",
        "/adventure.html",
        "/inspiration.html",
        "/freedom.html"
    ];

    const isWebsitePage = websitePages.includes(currentPath);

    // Always start at the top when a page is refreshed
    if (isWebsitePage) {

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
