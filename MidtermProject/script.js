document.addEventListener("DOMContentLoaded", () => {
    const searchToggle = document.getElementById("search-toggle");
    const searchOverlay = document.getElementById("search-overlay");
    const closeSearch = document.getElementById("close-search");

    if (searchToggle && searchOverlay && closeSearch) {
        searchToggle.addEventListener("click", (e) => {
            e.preventDefault();
            searchOverlay.style.display = "flex";
        });

        closeSearch.addEventListener("click", () => {
            searchOverlay.style.display = "none";
        });
    }
});
