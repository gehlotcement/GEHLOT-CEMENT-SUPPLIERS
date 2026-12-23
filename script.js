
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


// Private portal. Use only a public project key here. Credentials and session
// tokens are never saved to browser storage or included in a URL.
(() => {
    "use strict";
    const endpoint = "https://tzyelfrldcvnipymzeff.supabase.co/functions/v1/gcs-portal";
    const publicKey = "sb_publishable_7OoZdom2Eb7jM5NDlKAcAg_xlgPBZqB";
    const get = id => document.getElementById(id);
    const login = get("loginModal"), dashboard = get("dashboardModal");
    const entries = document.querySelectorAll("[data-login]");
    const loginForm = get("loginForm"), dealerForm = get("dealerForm");
    const rateForm = get("rateForm"), status = get("status");
    const user = get("dealerUser"), newPassword = get("dealerPassword");
    const dealer = get("dealerName"), product = get("rateProduct");
    let token = "", editing = "", revision = 0, busy = false, loading = false;
    let expiryTimer, toastTimer;

    async function request(action, body = {}, session = token) {
        let response;
        try {
            response = await fetch(endpoint, {
                method: "POST", cache: "no-store", credentials: "omit",
                headers: {
                    "Content-Type": "application/json", apikey: publicKey,
                    ...(session ? {Authorization: "Bearer " + session} : {})
                },
                body: JSON.stringify({action, ...body}),
                signal: AbortSignal.timeout(20000)
            });
        } catch {
            throw new Error("Connection failed. Check your network and refresh.");
        }
        const result = await response.json().catch(() => null);
        if (!response.ok || !result) {
            const error = new Error(result?.message || "Service unavailable. Please retry.");
            error.code = response.status;
            throw error;
        }
        return result;
    }

    function notify(message) {
        const toast = get("toast");
        clearTimeout(toastTimer);
        toast.textContent = message;
        toast.style.display = "block";
        toastTimer = setTimeout(() => toast.style.display = "none", 3500);
    }

    function note(message, error = false) {
        status.textContent = message;
        status.classList.toggle("error", error);
    }

    function edit(account) {
        editing = account?.id || "";
        dealerForm.reset();
        user.value = account?.username || "";
        newPassword.required = !editing;
        get("dealerHeading").textContent = editing ? "Edit dealer username" : "New dealer username";
        get("passwordLabel").textContent = editing ? "New password (leave blank to keep current)" : "Password (at least 12 characters)";
        get("saveDealer").textContent = editing ? "SAVE CHANGES" : "CREATE DEALER";
        get("cancelEdit").hidden = !editing;
        if (editing) user.focus();
    }

    function clearPrivate() {
        get("adminPanel").hidden = true;
        get("accounts").open = false;
        get("rateList").replaceChildren();
        get("dealerList").replaceChildren();
        get("dashboardMessage").textContent = "";
        get("dashboardTitle").textContent = "DASHBOARD";
        dealer.replaceChildren();
        product.replaceChildren();
        rateForm.reset();
        edit();
        note("");
    }

    function endSession(message) {
        ++revision;
        clearTimeout(expiryTimer);
        token = "";
        loading = false;
        busy = false;
        dashboard.close();
        clearPrivate();
        entries[0].textContent = "Login ↗";
        entries[1].textContent = "Dealer Login ↗";
        if (message) notify(message);
    }

    function element(tag, label, className = "") {
        const item = document.createElement(tag);
        item.textContent = label;
        item.className = className;
        return item;
    }
    function button(label, action) {
        const item = element("button", label, label === "Delete" ? "remove" : "");
        item.type = "button";
        item.onclick = action;
        return item;
    }
    function options(select, rows, field, placeholder) {
        const previous = select.value;
        select.replaceChildren(new Option(placeholder, ""));
        for (const row of rows) select.add(new Option(row[field], row.id));
        if (rows.some(row => row.id === previous)) select.value = previous;
    }
    function render({me, dealers, products, rates}) {
        const admin = me.role === "admin";
        get("dashboardTitle").textContent = admin ? "OWNER DASHBOARD" : "DEALER DASHBOARD";
        get("dashboardMessage").textContent = admin
            ? "Welcome Mukesh Gehlot. Manage your dealers and private rates."
            : "Welcome " + me.username + ". Here are your individual rates.";
        get("adminPanel").hidden = !admin;
        const names = new Map(dealers.map(row => [row.id, row.username]));
        if (admin) {
            options(dealer, dealers, "username", "Choose dealer");
            options(product, products, "name", "Choose product");
            const list = get("dealerList");
            list.replaceChildren();
            if (!dealers.length) list.append(element("p","Create your first dealer above.","access-note"));
            for (const row of dealers) {
                const item = element("div", "", "rate-item");
                item.append(element("strong", row.username),
                    button("Edit", () => edit(row)),
                    button("Delete", () => {
                        if (confirm("Permanently delete " + row.username + " and all their rates?")) {
                            change("delete", {id:row.id}, "Dealer deleted.");
                        }
                    }));
                list.append(item);
            }
        }
        const list = get("rateList");
        list.replaceChildren();
        if (!rates.length) list.append(element("p", "No rates available yet.", "access-note"));
        for (const row of rates) {
            if (!admin && row.dealer_id !== me.id) continue;
            const title = row.cement_products?.name || "Cement";
            const date = row.updated_at ? new Date(row.updated_at).toLocaleString("en-IN", {
                dateStyle:"medium", timeStyle:"short", timeZone:"Asia/Kolkata"
            }) + " IST" : "";
            const item = element("div", "", "rate-item");
            const copy = element("div", "");
            const name = names.get(row.dealer_id) || "Dealer";
            copy.append(element("strong", title),element("small",(admin ? name + " · " : "") + date));
            item.append(copy,element("strong","₹" + Number(row.price).toLocaleString("en-IN")));
            if (admin) {
                item.append(button("Edit", () => {
                    dealer.value = row.dealer_id;
                    product.value = row.product_id;
                    get("ratePrice").value = row.price;
                    get("ratePrice").focus();
                }), button("Delete", () => {
                    if (confirm("Delete " + name + "’s rate for " + title + "?")) {
                        change("removeRate", {id:row.id}, "Rate deleted.");
                    }
                }));
            }
            list.append(item);
        }
    }

    function handleError(error) {
        if ([401,403].includes(error.code)) endSession("Session expired. Please log in again.");
        else note(error.message, true);
    }

    async function reload(message = "", automatic = false) {
        if (!token || busy || loading || !dashboard.open) return;
        const version = revision;
        loading = true;
        if (!automatic) note("Loading…");
        try {
            const data = await request("load");
            if (revision !== version || !dashboard.open) return;
            render(data);
            if (!automatic || status.dataset.retry) {
                note(message);
                delete status.dataset.retry;
            }
        } catch (error) {
            if (version === revision) {
                status.dataset.retry = "true";
                handleError(error);
            }
        } finally {
            if (revision === version) loading = false;
        }
    }

    async function change(action, data, message) {
        if (busy || !token) return;
        const version = ++revision;
        loading = false;
        busy = true;
        note("Saving…");
        const controls = dashboard.querySelectorAll("form input, form select, form button, .rate-item button, #refresh");
        controls.forEach(el => el.disabled = true);
        try {
            await request(action, data);
            if (version !== revision) return;
            if (["create", "update"].includes(action) || (action === "delete" && data.id === editing)) edit();
            if (action === "saveRate") rateForm.reset();
        } catch (error) {
            if (version === revision) handleError(error);
            return;
        } finally {
            controls.forEach(el => el.disabled = false);
            if (version === revision) busy = false;
        }
        await reload(message);
    }

    function showDashboard() {
        dashboard.showModal();
        dashboard.querySelector(".modal-content").scrollTop = 0;
        reload();
    }
    entries.forEach(entry => entry.onclick = () => {
        if (token) return showDashboard();
        get("loginError").textContent = "";
        login.showModal();
        get("username").focus();
    });
    loginForm.onsubmit = async event => {
        event.preventDefault();
        const submit = loginForm.querySelector("button");
        if (submit.disabled) return;
        const version = ++revision;
        submit.disabled = true;
        submit.textContent = "SIGNING IN…";
        get("loginError").textContent = "";
        try {
            const session = await request("login", {username:get("username").value, password:get("password").value});
            if (version !== revision || !login.open) {
                request("logout",{},session.token).catch(() => {});
                return;
            }
            token = session.token;
            expiryTimer = setTimeout(() => endSession("Session expired. Log in again."), session.expires * 1000 - Date.now());
            login.close();
            loginForm.reset();
            entries.forEach(entry => entry.textContent = "Dashboard ↗");
            showDashboard();
        } catch (error) {
            if (version === revision) get("loginError").textContent = error.message;
        } finally {
            get("password").value = "";
            submit.disabled = false;
            submit.textContent = "LOGIN ↗";
        }
    };
    dealerForm.onsubmit = event => {
        event.preventDefault();
        const data = {username:user.value.trim(), password:newPassword.value, id:editing};
        newPassword.value = "";
        change(editing ? "update" : "create", data, editing ? "Dealer updated." : "Dealer created.");
    };
    rateForm.onsubmit = event => {
        event.preventDefault();
        change("saveRate", {dealer:dealer.value, product:product.value, price:get("ratePrice").value}, "Rate saved.");
    };
    get("cancelEdit").onclick = () => edit();
    get("refresh").onclick = () => reload("Rates refreshed.");
    get("logout").onclick = async () => {
        const previous = token;
        endSession();
        try {
            await request("logout", {}, previous);
            notify("Logged out.");
        } catch {
            notify("Signed out here. Server logout could not be confirmed.");
        }
    };
    for (const dialog of [login,dashboard]) {
        dialog.querySelector("[data-close]").onclick = () => dialog.close();
        dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
    }
    login.onclose = () => { get("password").value = ""; };
    dashboard.onclose = () => {
        if (!dashboard.open) {
            clearPrivate();
            loading = false;
            busy = false;
            ++revision;
        }
    };
    const sync = () => {
        if (document.visibilityState === "visible" && dashboard.open) reload("", true);
    };
    setInterval(sync, 30000);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pagehide", () => { if (token) endSession(); });
})();
