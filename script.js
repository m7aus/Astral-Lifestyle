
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

    // Detect the type of page navigation
    const navigationEntry = performance.getEntriesByType("navigation")[0];
    const isReload = navigationEntry?.type === "reload";

    // Reset scroll position only after a page refresh
    window.addEventListener("pageshow", () => {

        if (isWebsitePage && isReload) {

            // Remove any previous section hash after refreshing
            window.history.replaceState(
                window.history.state,
                "",
                window.location.pathname + window.location.search
            );

            window.scrollTo(0, 0);

            requestAnimationFrame(() => {
                window.scrollTo(0, 0);

                requestAnimationFrame(() => {
                    window.scrollTo(0, 0);
                });
            });
        }

    });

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
