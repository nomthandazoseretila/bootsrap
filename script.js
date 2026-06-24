// ==========================
// NAVBAR SCROLL EFFECT
// ==========================

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(!navbar) return;

    if(window.scrollY > 50){

        navbar.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.08)";

        navbar.style.background =
        "rgba(255,255,255,.95)";

        navbar.style.backdropFilter =
        "blur(10px)";

        navbar.style.padding =
        ".6rem 0";

    }else{

        navbar.style.boxShadow =
        "none";

        navbar.style.background =
        "#ffffff";

        navbar.style.backdropFilter =
        "none";

        navbar.style.padding =
        "1rem 0";

    }

});

// ==========================
// REVEAL ANIMATIONS
// ==========================

const reveals =
document.querySelectorAll(
".reveal, .fade-left, .fade-right, .zoom-in"
);

function revealOnScroll(){

    reveals.forEach(item => {

        const top =
        item.getBoundingClientRect().top;

        const trigger =
        window.innerHeight - 100;

        if(top < trigger){

            item.classList.add("active");

        }

    });

}

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();

// ==========================
// ACTIVE NAVIGATION
// ==========================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 150;

        const sectionHeight =
        section.offsetHeight;

        if(

            pageYOffset >= sectionTop &&
            pageYOffset <
            sectionTop + sectionHeight

        ){

            current =
            section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(

            link.getAttribute("href")
            === `#${current}`

        ){

            link.classList.add("active");

        }

    });

});

// ==========================
// SMOOTH SCROLL
// ==========================

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener(
    "click",
    function(e){

        e.preventDefault();

        const target =
        document.querySelector(
        this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});
// ==========================
// COUNTERS
// ==========================

const counters =
document.querySelectorAll(".counter");

let countersStarted = false;

function runCounters(){

    if(countersStarted) return;

    const stats =
    document.querySelector(".hero-stats");

    if(!stats) return;

    const position =
    stats.getBoundingClientRect().top;

    if(position < window.innerHeight){

        countersStarted = true;

        counters.forEach(counter => {

            const target =
            +counter.dataset.target;

            let count = 0;

            const increment =
            target / 100;

            function updateCounter(){

                if(count < target){

                    count += increment;

                    counter.innerText =
                    Math.floor(count);

                    requestAnimationFrame(
                    updateCounter
                    );

                }else{

                    if(target === 10000){

                        counter.innerText =
                        "10K+";

                    }else if(target === 49){

                        counter.innerText =
                        "4.9★";

                    }else{

                        counter.innerText =
                        target + "+";

                    }

                }

            }

            updateCounter();

        });

    }

}

window.addEventListener(
"scroll",
runCounters
);

runCounters();

// ==========================
// CONTACT FORM
// ==========================

const contactForm =
document.querySelector("#contactForm");

if(contactForm){

contactForm.addEventListener(
"submit",
function(e){

    e.preventDefault();

    const inputs =
    contactForm.querySelectorAll(
    "input, textarea"
    );

    let valid = true;

    inputs.forEach(input => {

        if(

            input.hasAttribute("required")
            &&
            input.value.trim() === ""

        ){

            valid = false;

            input.style.border =
            "2px solid #ef4444";

        }else{

            input.style.border =
            "none";

        }

    });

    if(valid){

        contactForm.reset();

        const successMessage =
        document.createElement("div");

        successMessage.className =
        "alert alert-success mt-3";

        successMessage.textContent =
        "Appointment request submitted successfully!";

        contactForm.appendChild(
        successMessage
        );

        setTimeout(() => {

            successMessage.remove();

        },4000);

    }

});

}
// ==========================
// SERVICE CARD HOVER
// ==========================

const cards =
document.querySelectorAll(
".service-card"
);

cards.forEach(card => {

    card.addEventListener(
    "mouseenter",
    () => {

        card.style.transform =
        "translateY(-12px)";

    });

    card.addEventListener(
    "mouseleave",
    () => {

        card.style.transform =
        "translateY(0)";

    });

});

// ==========================
// TESTIMONIAL CAROUSEL
// ==========================

const carousel =
document.querySelector(
"#testimonialCarousel"
);

if(carousel){

    new bootstrap.Carousel(
    carousel,
    {

        interval:5000,

        ride:"carousel",

        pause:false,

        wrap:true

    });

}

// ==========================
// HERO IMAGE PARALLAX
// ==========================

const heroImage =
document.querySelector(
".hero-image"
);

window.addEventListener(
"mousemove",
e => {

    if(!heroImage) return;

    const x =
    (window.innerWidth / 2 - e.clientX)
    / 50;

    const y =
    (window.innerHeight / 2 - e.clientY)
    / 50;

    heroImage.style.transform =
    `translate(${x}px, ${y}px)`;

});

// ==========================
// CURRENT YEAR
// ==========================

const year =
document.querySelector(
"#year"
);

if(year){

    year.textContent =
    new Date().getFullYear();

}

// ==========================
// PAGE LOADER
// ==========================

window.addEventListener(
"load",
() => {

    document.body.classList.add(
    "loaded"
    );

});

// ==========================
// SCROLL PROGRESS BAR
// ==========================

window.addEventListener(
"scroll",
() => {

    const scrollTop =
    document.documentElement.scrollTop;

    const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    const progress =
    (scrollTop / scrollHeight) * 100;

    const progressBar =
    document.querySelector(
    "#progressBar"
    );

    if(progressBar){

        progressBar.style.width =
        progress + "%";

    }

});

// ==========================
// BACK TO TOP BUTTON
// ==========================

const backToTop =
document.querySelector(
"#backToTop"
);

window.addEventListener(
"scroll",
() => {

    if(!backToTop) return;

    if(window.scrollY > 400){

        backToTop.classList.add(
        "show"
        );

    }else{

        backToTop.classList.remove(
        "show"
        );

    }

});

if(backToTop){

    backToTop.addEventListener(
    "click",
    () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}

// ==========================
// CONSOLE MESSAGE
// ==========================

console.log(
"Aurora Dental Studio Loaded Successfully"
);

window.addEventListener(
"load",
() => {

    document.body.classList.add(
    "loaded"
    );

});
// ==========================
// DARK MODE TOGGLE
// ==========================

const themeToggle =
document.querySelector(
"#themeToggle"
);

if(themeToggle){

    themeToggle.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
        "dark-mode"
        );

        const icon =
        themeToggle.querySelector("i");

        if(
        document.body.classList.contains(
        "dark-mode"
        )){

            icon.className =
            "bi bi-sun-fill";

            localStorage.setItem(
            "theme",
            "dark"
            );

        }else{

            icon.className =
            "bi bi-moon-fill";

            localStorage.setItem(
            "theme",
            "light"
            );

        }

    });

    if(
    localStorage.getItem("theme")
    === "dark"
    ){

        document.body.classList.add(
        "dark-mode"
        );

        themeToggle.querySelector("i")
        .className =
        "bi bi-sun-fill";

    }

}