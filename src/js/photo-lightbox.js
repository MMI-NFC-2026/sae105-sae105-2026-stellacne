// Visible on ferme-du-grand-jardin.html and verger-des-cotes.html.
const photoFigures = Array.from(document.querySelectorAll(
    "main > figure, main > section[aria-labelledby='titre-images'] figure"
));

const photos = photoFigures.flatMap((figure) => {
    const image = figure.querySelector("img");
    if (!image) return [];

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "photo-lightbox__trigger";
    trigger.setAttribute("aria-label", `Agrandir la photo : ${image.alt}`);
    figure.insertBefore(trigger, image);
    trigger.append(image);

    return [{
        image,
        caption: figure.querySelector("figcaption")?.textContent.trim() ?? "",
        trigger
    }];
});

if (photos.length > 0) {
    const dialog = document.createElement("dialog");
    dialog.className = "photo-lightbox";
    dialog.setAttribute("aria-label", "Photo agrandie");

    const closeButton = document.createElement("button");
    closeButton.className = "photo-lightbox__close";
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Fermer la photo");
    closeButton.textContent = "×";

    const previousButton = document.createElement("button");
    previousButton.className = "photo-lightbox__previous";
    previousButton.type = "button";
    previousButton.setAttribute("aria-label", "Photo précédente");
    previousButton.textContent = "←";

    const nextButton = document.createElement("button");
    nextButton.className = "photo-lightbox__next";
    nextButton.type = "button";
    nextButton.setAttribute("aria-label", "Photo suivante");
    nextButton.textContent = "→";

    const figure = document.createElement("figure");
    const enlargedImage = document.createElement("img");
    const caption = document.createElement("figcaption");
    figure.append(enlargedImage, caption);
    dialog.append(closeButton, previousButton, figure, nextButton);
    document.body.append(dialog);

    let activeIndex = 0;

    const showPhoto = (index) => {
        activeIndex = (index + photos.length) % photos.length;
        const photo = photos[activeIndex];
        enlargedImage.src = photo.image.src;
        enlargedImage.alt = photo.image.alt;
        caption.textContent = photo.caption;
        caption.hidden = !photo.caption;
    };

    photos.forEach((photo, index) => {
        photo.trigger.addEventListener("click", () => {
            showPhoto(index);
            dialog.showModal();
        });
    });

    previousButton.addEventListener("click", () => showPhoto(activeIndex - 1));
    nextButton.addEventListener("click", () => showPhoto(activeIndex + 1));
    closeButton.addEventListener("click", () => dialog.close());
    dialog.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            showPhoto(activeIndex - 1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            showPhoto(activeIndex + 1);
        }
    });
}
