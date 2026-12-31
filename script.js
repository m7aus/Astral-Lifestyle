
document.addEventListener("DOMContentLoaded", () => {

    // Identify all website pages
    const currentPath = window.location.pathname;

    const websitePages = [
        "/",
        "/index.html",
        "/adventure/",
        "/inspiration/",
        "/freedom/"
    ];

    const isWebsitePage = websitePages.includes(currentPath);

    // Allow the browser to restore scroll positions
    // when navigating backward or forward
    window.history.scrollRestoration = "auto";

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

// Handle page loading and refreshing
window.addEventListener("pageshow", (event) => {

    const currentPath = window.location.pathname;

    const websitePages = [
        "/",
        "/index.html",
        "/adventure/",
        "/inspiration/",
        "/freedom/"
    ];

    const isWebsitePage = websitePages.includes(currentPath);

    // Do not reset the page when returning through browser history
    if (isWebsitePage && !event.persisted) {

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

});
