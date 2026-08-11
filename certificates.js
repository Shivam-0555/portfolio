/* =====================================================
   CERTIFICATE LIGHTBOX
===================================================== */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxClose = document.getElementById("lightboxClose");

const previewButtons = document.querySelectorAll(".preview-btn");


/* Open lightbox */
previewButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const image = button.dataset.image;
        const title = button.dataset.title;

        lightboxImage.src = image;
        lightboxImage.alt = title;
        lightboxTitle.textContent = title;

        lightbox.classList.add("active");

        // Prevent background scrolling
        document.body.style.overflow = "hidden";

    });

});


/* Close lightbox */
function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

    // Clear image after animation
    setTimeout(() => {
        if (!lightbox.classList.contains("active")) {
            lightboxImage.src = "";
        }
    }, 300);
}


lightboxClose.addEventListener("click", closeLightbox);


/* Close when clicking outside the image */
lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


/* Close with ESC */
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && lightbox.classList.contains("active")) {
        closeLightbox();
    }

});