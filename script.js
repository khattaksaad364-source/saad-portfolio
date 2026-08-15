/* =========================
   MOBILE MENU
========================= */

const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");

if (menu && nav) {

    menu.addEventListener("click", () => {

        nav.classList.toggle("active");

        const isOpen =
            nav.classList.contains("active");

        menu.setAttribute(
            "aria-expanded",
            isOpen
        );

        menu.innerHTML =
            isOpen ? "✕" : "☰";

    });


    document
        .querySelectorAll("nav a")
        .forEach(link => {

            link.addEventListener("click", () => {

                if (window.innerWidth <= 850) {

                    nav.classList.remove("active");

                    menu.innerHTML = "☰";

                    menu.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            });

        });


    window.addEventListener("resize", () => {

        if (window.innerWidth > 850) {

            nav.classList.remove("active");

            menu.innerHTML = "☰";

            menu.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}


/* =========================
   SCROLL REVEAL
========================= */

const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target
                        .classList
                        .add("show");

                    observer
                        .unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


document
    .querySelectorAll(".reveal")
    .forEach(element => {

        observer.observe(element);

    });


/* =========================
   NAVBAR SCROLL
========================= */

const navbar =
    document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* =========================
   SMOOTH SCROLL
========================= */

document
    .querySelectorAll('a[href^="#"]')
    .forEach(link => {

        link.addEventListener(
            "click",
            function (event) {

                const targetId =
                    this.getAttribute("href");

                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }

                const target =
                    document.querySelector(targetId);

                if (target) {

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }
        );

    });