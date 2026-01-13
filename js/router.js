// ==================== ROUTES LIST ====================
const routes = {
    "/home": "pages/home.html",
    "/about": "pages/about.html",
    "/services": "pages/services.html",
    "/contact": "pages/contact.html",

    // Service detail pages
    "/service-web": "pages/web.html",
    "/service-apps": "pages/apps.html",
    "/service-design": "pages/design.html",
    "/service-data": "pages/data.html",
    "/service-digital": "pages/digital.html",

    // Legal pages
    "/privacy": "pages/privacy.html",
    "/terms": "pages/terms.html",
    "/refund": "pages/refund.html"
};

// ==================== LOADING PAGES ====================
async function loadPage(route) {
    const app = document.getElementById("app");
    const file = routes[route] || routes["/home"];

    try {
        const res = await fetch(file);
        const html = await res.text();

        // UPDATE CONTENT
        app.innerHTML = html;

        // SCROLL TO TOP
        window.scrollTo(0, 0);

        // FADE IN
        setTimeout(() => {
            document.getElementById("app").classList.remove("fade-out");
        }, 50);

        // SET ACTIVE SERVICE TAB
        setTimeout(setActiveServiceTab, 200);
    } catch (err) {
        app.innerHTML = "<h2>Page not found</h2>";
    }
}

// ==================== ROUTER WITH FADE ====================
function router() {
    // FADE OUT BEFORE LOADING NEW PAGE
    document.getElementById("app").classList.add("fade-out");

    setTimeout(() => {
        const hash = location.hash.replace("#", "") || "/home";
        loadPage(hash);
    }, 300); // matches CSS fade duration
}

window.addEventListener("hashchange", router);
window.addEventListener("load", () => {
    router();
    loadFooter(); // load footer component
});

// ==================== ACTIVE SERVICE TAB HIGHLIGHT ====================
function setActiveServiceTab() {
    const current = location.hash.replace("#", "");

    const nav = document.querySelector(".service-nav");
    if (!nav) return; // if no service nav on page

    const tabs = nav.querySelectorAll(".card");
    tabs.forEach(tab => {
        const route = tab.getAttribute("data-route");
        if (route === current) {
            tab.classList.add("active");
        } else {
            tab.classList.remove("active");
        }
    });
}

// ==================== MOBILE MENU TOGGLE ====================
function toggleMenu() {
    const menu = document.getElementById("menu");
    if (!menu) return;
    menu.classList.toggle("show");
}

// ==================== SCROLL TO TOP BUTTON ====================
const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==================== AUTO CLOSE MOBILE MENU ====================
document.addEventListener("click", function(e) {
    if (e.target.matches(".navbar a")) {
        const menu = document.getElementById("menu");
        if (menu.classList.contains("show")) {
            menu.classList.remove("show");
        }
    }
});

// ==================== FOOTER COMPONENT LOADER ====================
async function loadFooter() {
    const res = await fetch("pages/footer.html");
    const html = await res.text();
    document.getElementById("footer-area").innerHTML = html;
}

// ==================== CONTACT FORM HANDLER ====================
document.addEventListener("submit", function (e) {
    if (e.target && e.target.id === "contactForm") {
        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            alert("Please fill in all required fields.");
            return;
        }

        // WhatsApp message text
        let waText = `Hello Zenviro Tech!%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}%0AMessage: ${message}`;
        let whatsappURL = `https://api.whatsapp.com/send?phone=+917000835575&text=${waText}`;

        // mailto fallback
        let mailtoLink = `mailto:info@zenvirotech.in?subject=New Contact Form Message from ${name}&body=${waText}`;

        document.getElementById("contactFeedback").innerText =
            "Thanks! Opening WhatsApp or email client...";

        // open WhatsApp first
        window.open(whatsappURL);

        // fallback to mail if WhatsApp is not available
        setTimeout(() => {
            window.open(mailtoLink);
        }, 1500);

        // clear form
        e.target.reset();
    }
});

// ==================== REMEMBER DARK MODE ====================
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("darkMode", document.body.classList.contains("dark-mode"));
}

// On load — remember mode
if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
}

// ==================== TAB NAVIGATION HANDLER ====================
document.addEventListener("click", function(event) {
    const target = event.target;
    if (target.classList.contains("tab-link")) {
        const route = target.getAttribute("data-route");
        location.hash = route; // triggers hashchange -> routing
    }
});
