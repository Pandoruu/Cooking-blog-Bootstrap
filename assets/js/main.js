const yearTarget = document.getElementById("current-year");
if (yearTarget) {
    yearTarget.textContent = String(new Date().getFullYear());
}

// load more rows on the recipes page.
const loadMoreButton = document.getElementById("load-more-recipes");
if (loadMoreButton) {
    const recipeRows = Array.from(document.querySelectorAll(".recipe-row"));
    const updateButtonState = () => {
        const hasHidden = recipeRows.some((row) => row.classList.contains("d-none"));
        if (!hasHidden) {
            loadMoreButton.disabled = true;
            loadMoreButton.textContent = "Đã hiển thị tất cả";
        }
    };

    updateButtonState();

    loadMoreButton.addEventListener("click", () => {
        const nextRow = recipeRows.find((row) => row.classList.contains("d-none"));
        if (nextRow) {
            nextRow.classList.remove("d-none");
            nextRow.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        updateButtonState();
    });
}

// load more rows on the posts page.
const loadMorePostsButton = document.getElementById("load-more-posts");
if (loadMorePostsButton) {
    const postRows = Array.from(document.querySelectorAll(".post-row"));
    const updatePostButtonState = () => {
        const hasHidden = postRows.some((row) => row.classList.contains("d-none"));
        if (!hasHidden) {
            loadMorePostsButton.disabled = true;
            loadMorePostsButton.textContent = "Đã hiển thị tất cả";
        }
    };

    updatePostButtonState();

    loadMorePostsButton.addEventListener("click", () => {
        const nextRow = postRows.find((row) => row.classList.contains("d-none"));
        if (nextRow) {
            nextRow.classList.remove("d-none");
            nextRow.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        updatePostButtonState();
    });
}