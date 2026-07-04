// ================================
// AgroRent JavaScript
// ================================

// Smooth Scroll for Navbar Links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// ================================
// Sticky Navbar Effect
// ================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "#ffffff";
        header.style.boxShadow = "0 8px 20px rgba(0,0,0,.12)";

    } else {

        header.style.background = "rgba(255,255,255,.75)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";
    }

});

// ================================
// Search Button
// ================================

const searchBtn = document.querySelector(".search-box button");

searchBtn.addEventListener("click", () => {

    const input = document.querySelector(".search-box input");

    if (input.value.trim() === "") {

        alert("Please enter equipment name.");

    } else {

        alert("Searching for: " + input.value);

    }

});

// ================================
// Book Now Buttons
// ================================

const bookButtons = document.querySelectorAll(".equipment-card button");

bookButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert("Booking request sent successfully!");

    });

});

// ================================
// Become Owner Button
// ================================

const ownerBtn = document.querySelector(".owner button");

ownerBtn.addEventListener("click", () => {

    alert("Owner Registration Coming Soon!");

});

// ================================
// Contact Form
// ================================

const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = form.querySelector("input[type='text']").value.trim();
    const email = form.querySelector("input[type='email']").value.trim();
    const message = form.querySelector("textarea").value.trim();

    if (name === "" || email === "" || message === "") {

        alert("Please fill all fields.");

        return;

    }

    alert("Thank you " + name + "! We received your message.");

    form.reset();

});

// ================================
// Reveal Animation
// ================================

const revealElements = document.querySelectorAll(
    ".category-card, .equipment-card, .review-card"
);

function reveal() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = ".6s";

});

window.addEventListener("scroll", reveal);

reveal();

// ================================
// Back To Top Button
// ================================

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.right = "25px";
topBtn.style.bottom = "25px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.borderRadius = "50%";
topBtn.style.border = "none";
topBtn.style.background = "#2E7D32";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.boxShadow = "0 10px 20px rgba(0,0,0,.2)";
topBtn.style.transition = ".3s";

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

// ================================
// Welcome Message
// ================================

window.onload = () => {

    console.log("Welcome to AgroRent 🚜");

};

// ================================
// LOGIN MODAL
// ================================

const loginButton = document.querySelector(".login-btn");
const loginModal = document.getElementById("loginModal");
const closeBtn = document.querySelector(".close-btn");

loginButton.onclick = () => {

    loginModal.style.display = "flex";

}

closeBtn.onclick = () => {

    loginModal.style.display = "none";

}

window.onclick = (e) => {

    if(e.target == loginModal){

        loginModal.style.display = "none";

    }

}

// Login Form

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const email=document.getElementById("email").value;

    const password=document.getElementById("password").value;

    if(email=="admin@gmail.com" && password=="12345"){

        alert("Login Successful 🚜");

        loginModal.style.display="none";

    }
    else{

        alert("Invalid Email or Password");

    }

});