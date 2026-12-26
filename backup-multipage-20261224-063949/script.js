
/* Friendly cosmic developer */

document.addEventListener("DOMContentLoaded", function () {

    const astronaut = document.querySelector(".cosmic-developer");
    const bubble = document.querySelector(".astro-bubble");

    if (!astronaut || !bubble) return;

    // Welcome visitors
    astronaut.classList.add("greeting");
    bubble.textContent = "Hey, welcome!";

    setTimeout(function () {
        astronaut.classList.remove("greeting");
    }, 3500);

    // React to mouse and keyboard
    function greetVisitor() {
        bubble.textContent = "Let's build something!";
    }

    astronaut.addEventListener("mouseenter", greetVisitor);
    astronaut.addEventListener("focus", greetVisitor);

    // React to mobile taps
    astronaut.addEventListener("click", function () {
        bubble.textContent = "Thanks for stopping by!";
        astronaut.classList.add("greeting");

        setTimeout(function () {
            astronaut.classList.remove("greeting");
        }, 3000);
    });

});


/* Journey scroll animation */

document.addEventListener("DOMContentLoaded", function () {

    const items = document.querySelectorAll(".journey-item");

    if (!("IntersectionObserver" in window)) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.remove("journey-pending");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    items.forEach(function (item) {
        item.classList.add("journey-pending");
        observer.observe(item);
    });

});

