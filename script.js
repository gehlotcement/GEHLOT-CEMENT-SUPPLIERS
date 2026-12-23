
const BUSINESS_PHONE = "919414342503";

// PRODUCTS
const products = [
    {
        name: "Wonder Cement",
        icon: "◈",
        description: "Quality cement for reliable construction."
    },
    {
        name: "Wonder OPC",
        icon: "◆",
        description: "Ask us about availability and specifications."
    },
    {
        name: "Wonder PPC",
        icon: "✦",
        description: "Contact our team for current product details."
    }
];

const productGrid = document.getElementById("productGrid");

productGrid.innerHTML = products.map(product => `
    <div class="product-card">
        <div class="product-icon">${product.icon}</div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <a target="_blank" href="https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent("Please share details and today's rate for " + product.name)}">
            ENQUIRE NOW ↗
        </a>
    </div>
`).join("");


// MOBILE MENU

document.getElementById("menuBtn").onclick = () => {
    document.getElementById("nav").classList.toggle("active");
};

document.querySelectorAll("#nav a").forEach(link => {
    link.onclick = () => {
        document.getElementById("nav").classList.remove("active");
    };
});


// LOGIN SYSTEM - DEMO ONLY

function openLogin() {
    document.getElementById("loginModal").classList.add("active");
}

function closeLogin() {
    document.getElementById("loginModal").classList.remove("active");
}

function closeDashboard() {
    document.getElementById("dashboardModal").classList.remove("active");
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 2500);
}


// DEMO CREDENTIALS:
// OWNER: owner / 1234
// DEALER: dealer / 1234

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const role = document.getElementById("loginRole").value;
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    let valid = false;

    if (role === "admin" && username === "owner" && password === "1234") {
        valid = true;
    }

    if (role === "dealer" && username === "dealer" && password === "1234") {
        valid = true;
    }

    if (!valid) {
        showToast("Incorrect username or password!");
        return;
    }

    closeLogin();

    document.getElementById("dashboardModal").classList.add("active");

    document.getElementById("dashboardTitle").textContent =
        role === "admin" ? "OWNER DASHBOARD" : "DEALER DASHBOARD";

    document.getElementById("dashboardMessage").textContent =
        role === "admin"
        ? "Welcome Mukesh Gehlot. Manage your demo dealer rates."
        : "Welcome dealer. Here are the rates assigned to your account.";

    document.getElementById("adminPanel").style.display =
        role === "admin" ? "block" : "none";

    document.getElementById("rateForm").dataset.role = role;

    renderRates(role, username);
});


// RATE MANAGEMENT

function getRates() {
    return JSON.parse(localStorage.getItem("gehlotRates") || "[]");
}

function saveRates(rates) {
    localStorage.setItem("gehlotRates", JSON.stringify(rates));
}

document.getElementById("rateForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const dealer = document.getElementById("dealerName").value.trim().toLowerCase();
    const product = document.getElementById("rateProduct").value;
    const price = document.getElementById("ratePrice").value;

    if (!dealer || Number(price) <= 0) {
        showToast("Enter valid dealer and price!");
        return;
    }

    let rates = getRates();

    rates = rates.filter(rate =>
        !(rate.dealer === dealer && rate.product === product)
    );

    rates.push({
        dealer: dealer,
        product: product,
        price: Number(price),
        date: new Date().toLocaleDateString("en-IN")
    });

    saveRates(rates);

    this.reset();

    renderRates("admin", "owner");

    showToast("Dealer rate updated successfully!");
});


// DISPLAY RATES

function renderRates(role, username) {
    const rateList = document.getElementById("rateList");

    let rates = getRates();

    if (role === "dealer") {
        rates = rates.filter(rate => rate.dealer === username.toLowerCase());
    }

    if (rates.length === 0) {
        rateList.innerHTML =
            '<p class="demo-note">No rates available for this account yet.</p>';
        return;
    }

    rateList.innerHTML = rates.map(rate => `
        <div class="rate-item">
            <div>
                <strong>${escapeHTML(rate.product)}</strong>
                <div style="color:#a0aa9c;font-size:10px;margin-top:5px">
                    ${role === "admin" ? "Dealer: " + escapeHTML(rate.dealer) + " · " : ""}
                    ${escapeHTML(rate.date)}
                </div>
            </div>
            <strong>₹${Number(rate.price).toLocaleString("en-IN")}</strong>
            ${role === "admin" ? `
                <button onclick="deleteRate('${encodeURIComponent(rate.dealer)}','${encodeURIComponent(rate.product)}')"
                style="background:none;border:0;color:#ff7777;cursor:pointer">×</button>
            ` : ""}
        </div>
    `).join("");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function deleteRate(dealer, product) {
    if (!confirm("Delete this dealer rate?")) return;

    let rates = getRates();

    rates = rates.filter(rate =>
        !(rate.dealer === decodeURIComponent(dealer) &&
          rate.product === decodeURIComponent(product))
    );

    saveRates(rates);
    renderRates("admin", "owner");

    showToast("Rate deleted!");
}


// LOGOUT

function logout() {
    closeDashboard();
    document.getElementById("loginForm").reset();
    showToast("Logged out successfully!");
}


// CUSTOMER ENQUIRY FORM

document.getElementById("enquiryForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const data = new FormData(this);

    const message = `
Hello Gehlot Cement Suppliers!

Name: ${data.get("name")}
Mobile: ${data.get("phone")}
Enquiry: ${data.get("type")}
Message: ${data.get("message")}

Please contact me.
`;

    const url = "https://wa.me/" + BUSINESS_PHONE +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank", "noopener");

    this.reset();
});


// MODAL BACKGROUND CLOSE

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", function(e) {
        if (e.target === this) {
            this.classList.remove("active");
        }
    });
});
