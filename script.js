
const images = document.querySelectorAll(".item");
const filterButtons = document.querySelectorAll(".filters button");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;

        images.forEach(img => {
            img.classList.toggle(
                "hide",
                category !== "all" && !img.classList.contains(category)
            );
        });
    });
});

const lightbox = document.getElementById("lightbox");
const largeImage = document.getElementById("largeImage");

let currentImages = [];
let currentIndex = 0;

function updateImage() {
    largeImage.src = currentImages[currentIndex].src;
    largeImage.alt = currentImages[currentIndex].alt;
}

images.forEach(img => {
    img.addEventListener("click", () => {
        currentImages = [...images].filter(image =>
            !image.classList.contains("hide")
        );
        currentIndex = currentImages.indexOf(img);
        updateImage();
        lightbox.classList.add("show");
    });
});

document.getElementById("close").onclick = () => {
    lightbox.classList.remove("show");
};

document.getElementById("next").onclick = () => {
    currentIndex = (currentIndex + 1) % currentImages.length;
    updateImage();
};

document.getElementById("prev").onclick = () => {
    currentIndex = (currentIndex - 1 + currentImages.length)
        % currentImages.length;
    updateImage();
};

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.classList.remove("show");
    }
});

document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") lightbox.classList.remove("show");
    if (event.key === "ArrowRight") {
        currentIndex = (currentIndex + 1) % currentImages.length;
        updateImage();
    }
    if (event.key === "ArrowLeft") {
        currentIndex = (currentIndex - 1 + currentImages.length)
            % currentImages.length;
        updateImage();
    }
});
