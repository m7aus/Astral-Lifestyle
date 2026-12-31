
document.addEventListener("DOMContentLoaded", () => {

    // Always open the homepage at the top when it loads or refreshes
    const isHomePage =
        window.location.pathname === "/" ||
        window.location.pathname.endsWith("/index.html");

    if (isHomePage) {
        window.history.replaceState(
            window.history.state,
            "",
            window.location.pathname + window.location.search
        );

        window.scrollTo(0, 0);
    }

    // Handle navigation links without creating browser history entries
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

            // Replace the current URL instead of adding a history entry
            const newURL =
                window.location.pathname +
                window.location.search +
                hash;

            window.history.replaceState(
                window.history.state,
                "",
                newURL
            );

            // Smoothly scroll to the selected section
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

});
