
// Select all gallery items
const items = document.querySelectorAll(".gallery-item");

// Select filter buttons
const filterButtons = document.querySelectorAll(".filters button");

// Category Filtering
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        items.forEach(item => {

            if (category === "all" ||
                item.dataset.category === category) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

    });

});

// Lightbox Elements
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");

const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

// Store visible images
let visibleItems = [];
let currentIndex = 0;

// Open Lightbox
function openLightbox(index) {

    visibleItems = Array.from(items).filter(
        item => item.style.display !== "none"
    );

    currentIndex = index;

    showImage();

    lightbox.classList.add("show");
}

// Display Selected Image
function showImage() {

    const item = visibleItems[currentIndex];

    lightboxImg.src = item.querySelector("img").src;

    lightboxTitle.textContent =
        item.querySelector("h3").textContent;

}

// Click Gallery Images
items.forEach(item => {

    item.addEventListener("click", () => {

        visibleItems = Array.from(items).filter(
            element => element.style.display !== "none"
        );

        const index = visibleItems.indexOf(item);

        openLightbox(index);

    });

});

// Previous Image
prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleItems.length - 1;
    }

    showImage();

});

// Next Image
nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= visibleItems.length) {
        currentIndex = 0;
    }

    showImage();

});

// Close Lightbox
closeBtn.addEventListener("click", () => {

    lightbox.classList.remove("show");

});

// Close when clicking outside the image
lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        lightbox.classList.remove("show");
    }

});