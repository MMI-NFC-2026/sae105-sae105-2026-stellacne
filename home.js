const carousel = document.querySelector("[data-producer-carousel]");

if (carousel) {
    const cards = Array.from(carousel.querySelectorAll("#producteurs-accueil > li"));
    const previousButton = carousel.querySelector("[data-carousel-prev]");
    const nextButton = carousel.querySelector("[data-carousel-next]");
    let activeIndex = cards.findIndex((card) => card.classList.contains("is-active"));

    if (cards.length > 0 && previousButton && nextButton) {
        if (activeIndex < 0) {
            activeIndex = 0;
            cards[activeIndex].classList.add("is-active");
        }

        const showCard = (index) => {
            cards[activeIndex].classList.remove("is-active");
            activeIndex = (index + cards.length) % cards.length;
            cards[activeIndex].classList.add("is-active");
        };

        previousButton.addEventListener("click", () => showCard(activeIndex - 1));
        nextButton.addEventListener("click", () => showCard(activeIndex + 1));
        document.body.classList.add("has-home-carousel");
    }
}

const producerPage = document.querySelector(".page-producteurs");

if (producerPage) {
    const form = producerPage.querySelector("main > form");
    const cards = Array.from(producerPage.querySelectorAll("main > ul > li"));
    const counter = producerPage.querySelector("main > form + p");
    const productSelect = producerPage.querySelector("#produit");
    const labelSelect = producerPage.querySelector("#label");

    const filterProducers = () => {
        const product = productSelect?.value ?? "";
        const label = labelSelect?.value ?? "";
        let visibleCount = 0;

        cards.forEach((card) => {
            const matchesProduct = !product || card.dataset.product === product;
            const matchesLabel = !label || card.dataset.label === label;
            const isVisible = matchesProduct && matchesLabel;
            card.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });

        if (counter) {
            counter.textContent = `${visibleCount} producteur${visibleCount > 1 ? "s" : ""} partenaire${visibleCount > 1 ? "s" : ""}`;
        }
    };

    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            filterProducers();
        });
    }
}
