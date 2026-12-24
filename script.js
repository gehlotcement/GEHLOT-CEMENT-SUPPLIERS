
const BUSINESS_PHONE = "917728042503";

// PRODUCTS
const products = [
    {
        "name": "Wonder PPC",
        "description": "Versatile cement for general construction, plastering and lasting durability.",
        "icon": "M7 3h10l-1 3c2 2 3 5 3 9v5l1 1H4l1-1v-5c0-4 1-7 3-9L7 3ZM8 6h8M5.8 11h12.4M5 17h14"
    },
    {
        "name": "Wonder OPC 53 Grade",
        "description": "High early strength for structural concrete, columns and beams.",
        "icon": "M7 3h10l-1 3c2 2 3 5 3 9v5l1 1H4l1-1v-5c0-4 1-7 3-9L7 3ZM8 6h8M5.8 11h12.4M5 17h14"
    },
    {
        "name": "Wonder Xtreme",
        "description": "Premium blended cement for high-strength RCC and slab work.",
        "icon": "M7 3h10l-1 3c2 2 3 5 3 9v5l1 1H4l1-1v-5c0-4 1-7 3-9L7 3ZM8 6h8M5.8 11h12.4M5 17h14"
    },
    {
        "name": "Wonder Plus",
        "description": "Premium cement for smooth finishes, improved coverage and durable construction.",
        "icon": "M7 3h10l-1 3c2 2 3 5 3 9v5l1 1H4l1-1v-5c0-4 1-7 3-9L7 3ZM8 6h8M5.8 11h12.4M5 17h14"
    }
];

const productGrid = document.getElementById("productGrid");

productGrid.innerHTML = products.map((product,index) => `
    <div class="product-card" data-product-index="${index}">
        <svg class="product-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${product.icon}"/></svg>
        <h3>${product.name}</h3>
        <p>${product.description}</p><button type="button" class="product-detail-btn">View Details →</button>
        <a target="_blank" rel="noopener" href="https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent("Please share details and today's rate for " + product.name)}">
            Enquire on WhatsApp ↗
        </a>
    </div>
`).join("");



const productDetails = {
 "Wonder PPC": {type:"Portland Pozzolana Cement",benefits:["Good workability","Long-term durability","Lower heat of hydration than typical OPC"],uses:"Residential construction: suitable for general concrete work such as floors and foundations where specified. Masonry: used in mortar for brick and block walls. Plastering: suitable for internal and external wall finishes. Durability: pozzolanic cement can help reduce permeability when correctly mixed and cured."},
 "Wonder OPC 53 Grade": {type:"Ordinary Portland Cement – 53 Grade",benefits:["High early strength","Suitable for structural concrete","53 grade classification"],uses:"Structural RCC: beams, columns, slabs and foundations when specified in the structural design. Precast concrete: useful where early strength is important for production schedules. Commercial construction: suitable for engineered concrete mixes requiring OPC 53 grade. Concrete strength depends on mix design, workmanship and curing, not cement grade alone."},
 "Wonder Xtreme": {type:"Premium cement",benefits:["Designed for strength and durability","Suitable for a range of concrete applications"],uses:"Roof and slab work: consider for engineered concrete mixes where the product datasheet permits. Residential and commercial projects: may be considered for beams, columns and other RCC elements with engineer approval. General concrete: select the mix and curing method according to the project requirements and current manufacturer guidance."},
 "Wonder Plus": {type:"Premium cement",benefits:["Designed for workability and finish","Suitable for general building applications"],uses:"Brick and block masonry: consider for mortar mixes appropriate to the wall design. Wall finishing: internal and external plastering where the manufacturer recommends it. Residential renovation: suitable applications may include repairs and general building work, subject to compatibility. Concrete work: use only where the cement type meets the project specification."}
};
const detailDialog=document.getElementById("productDetailsDialog");
function showProduct(index){
 const p=products[index], d=productDetails[p.name];
 if(!d)return;
 document.getElementById("detailName").textContent=p.name;
 document.getElementById("detailType").textContent=d.type;
 document.getElementById("detailDescription").textContent=p.description;
 document.getElementById("detailBenefits").replaceChildren(...d.benefits.map(b=>{const li=document.createElement("li");li.textContent=b;return li;}));
 document.getElementById("detailUses").textContent=d.uses;
 document.getElementById("detailEnquiry").href="https://wa.me/"+BUSINESS_PHONE+"?text="+encodeURIComponent("Please share today's price and availability for "+p.name);
 detailDialog.showModal();
}
productGrid.addEventListener("click",e=>{
 if(e.target.closest("a"))return;
 const card=e.target.closest("[data-product-index]");
 if(card)showProduct(Number(card.dataset.productIndex));
});
document.getElementById("detailClose").addEventListener("click",()=>detailDialog.close());
detailDialog.addEventListener("click",e=>{if(e.target===detailDialog)detailDialog.close();});

// Track visible cards immediately, but play the intro only after the first language choice.
(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.getElementById("languageDialog").addEventListener("close", () => {
        document.querySelector("main").classList.add("intro");
    }, { once: true });

    // Elements are visible by default, even without IntersectionObserver.
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            observer.unobserve(entry.target);
            entry.target.classList.add("arrived");
        }
    }, { rootMargin: "0px 0px 24px" });
    document.querySelectorAll(
        ".quick-tile, .product-card, .rate-grid > *, .dealer-card, .about-section, .contact-panel > *"
    ).forEach(element => observer.observe(element));
})();

// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
function setMenu(open) {
    nav.classList.toggle("active",open);
    menuBtn.setAttribute("aria-expanded",String(open));
}
menuBtn.onclick = () => setMenu(!nav.classList.contains("active"));
document.addEventListener("click",event => {
    if (!menuBtn.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown",event => {
    if (event.key === "Escape" && nav.classList.contains("active")) {
        setMenu(false);
        menuBtn.focus();
    }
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
    const registration = get("registerModal"), registerForm = get("registerForm");
    const publicRegister = document.querySelector(".dealer-rate-box [data-register]");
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
        const orderPanel=get("optionalDealerOrder");if(orderPanel){orderPanel.hidden=true;orderPanel.replaceChildren();}
        get("adminPanel").hidden = true;
        get("accounts").open = false;
        get("rateList").replaceChildren();
        get("dealerList").replaceChildren();
        get("dailyWhatsAppList").replaceChildren();
        get("dashboardMessage").textContent = "";
        get("dashboardTitle").textContent = "DASHBOARD";
        dealer.onchange = null;
        get("dealerCheck").textContent = "";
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
        publicRegister.hidden = false;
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
    // BEGIN OPTIONAL DEALER ORDER MODULE
    function renderDealerOrder(me, rates) {
        const panel = get("optionalDealerOrder");
        if (!panel) return;
        if (me.role !== "dealer") { panel.hidden = true; panel.replaceChildren(); return; }
        const oldProduct = panel.querySelector("select")?.value;
        const oldQty = panel.querySelector("input")?.value;
        panel.hidden = false;
        panel.replaceChildren();
        panel.append(element("h3","Online Dealer Order"));
        const own = rates.filter(r=>r.dealer_id===me.id && Number(r.price)>0);
        if (!own.length) { panel.append(element("p","Order available after your rates are assigned.")); return; }
        const form = document.createElement("form");
        const select = document.createElement("select");
        select.setAttribute("aria-label","Cement product");
        own.forEach(r=>select.add(new Option((r.cement_products?.name || "Cement")+" – ₹"+r.price,r.id)));
        if(own.some(r=>r.id===oldProduct)) select.value=oldProduct;
        const qty=document.createElement("input");
        qty.type="number";qty.min="1";qty.max="10000";qty.step="1";qty.required=true;qty.value=oldQty||"1";qty.setAttribute("aria-label","Number of bags");
        const total=element("strong","");
        const update=()=>{const rate=own.find(r=>r.id===select.value);total.textContent=qty.checkValidity()&&rate?"Estimated total: ₹"+(Number(rate.price)*Number(qty.value)).toLocaleString("en-IN"):"Enter a valid quantity.";};
        select.onchange=update;qty.oninput=update;
        const submit=element("button","Send Order on WhatsApp ↗","primary-btn");submit.type="submit";
        form.append(element("label","Select cement"),select,element("label","Quantity (bags)"),qty,total,submit,element("small","Order request only. Final price, stock and delivery subject to owner confirmation."));
        form.onsubmit=e=>{e.preventDefault();if(!token||!dashboard.open||busy||!form.reportValidity())return;const rate=own.find(r=>r.id===select.value);if(!rate)return;const message=["नमस्कार मुकेश जी,","मुझे सीमेंट का ऑर्डर देना है।","डीलर: "+me.username,"उत्पाद: "+(rate.cement_products?.name||"Cement"),"मात्रा: "+qty.value+" बैग","प्रति बैग भाव: ₹"+rate.price,"अनुमानित कुल: ₹"+(Number(rate.price)*Number(qty.value)),"कृपया उपलब्धता और डिलीवरी की पुष्टि करें।"].join("\n");window.open("https://wa.me/917728042503?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");};
        panel.append(form);update();
    }
    // END OPTIONAL DEALER ORDER MODULE
    function render({me, dealers, products, rates}) {
        renderDealerOrder(me,rates);
        const admin = me.role === "admin";
        get("dashboardTitle").textContent = admin ? "OWNER DASHBOARD" : "DEALER DASHBOARD";
        get("dashboardMessage").textContent = admin
            ? "Welcome Mukesh Gehlot. Manage your dealers and private rates."
            : "Welcome " + me.username + ". Here are your individual rates.";
        get("adminPanel").hidden = !admin;
        const names = new Map(dealers.map(row => [row.id, row.username]));
        if (admin) {
            const daily = get("dailyWhatsAppList");
            daily.replaceChildren();
            const today = new Date().toLocaleDateString("en-IN",{timeZone:"Asia/Kolkata"});
            for (const row of dealers) {
                const phone = row.contact?.phone || "";
                const assigned = rates.filter(rate => rate.dealer_id === row.id);
                const item = element("div","","rate-item");
                item.append(element("strong",row.contact?.shop_name || row.username));
                if (!/^[6-9]\d{9}$/.test(phone) || !assigned.length) {
                    item.append(element("small","मोबाइल नंबर या भाव उपलब्ध नहीं हैं।"));
                } else {
                    item.append(button("WhatsApp ↗",()=>{
                        if (!token || !dashboard.open || busy) return;
                        if (!confirm("क्या आपने "+phone+" नंबर और इस डीलर की WhatsApp अपडेट प्राप्त करने की सहमति की पुष्टि कर ली है?")) return;
                        const lines = assigned.map(rate => "▪️ "+(rate.cement_products?.name || "सीमेंट")+" – ₹"+Number(rate.price).toLocaleString("en-IN"));
                        const message = ["🏢 *GEHLOT CEMENT SUPPLIERS*","वंडर सीमेंट अधिकृत वितरक, बालोतरा","","🌞 सुप्रभात, प्रिय डीलर साथी!","📅 दिनांक: "+today,"","📢 *आज के सीमेंट के भाव*",...lines,"","सभी भाव प्रति बैग के अनुसार हैं।","ऑर्डर एवं अधिक जानकारी के लिए संपर्क करें।","👤 मुकेश गहलोत","📞 7728042503","📍 समदड़ी रोड, गांधीपुरा, बालोतरा, राजस्थान","","🙏 आपके सहयोग एवं विश्वास के लिए धन्यवाद।","*आपका विश्वास, हमारी पहचान।*"].join("\n");
                        window.open("https://wa.me/91"+phone+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");
                    }));
                }
                daily.append(item);
            }
            if (!dealers.length) daily.append(element("p","कोई डीलर उपलब्ध नहीं है।"));
            options(dealer, dealers, "username", "Choose dealer");
            dealer.onchange = () => {
                const contact = dealers.find(row => row.id === dealer.value)?.contact;
                get("dealerCheck").textContent = contact
                    ? contact.shop_name + " · " + contact.city + " · " + contact.full_name + " · " + contact.phone +
                    " — Self-registered. Confirm the dealer’s identity before sharing rates." : "";
            };
            dealer.onchange();
            options(product, products, "name", "Choose product");
            const list = get("dealerList");
            list.replaceChildren();
            if (!dealers.length) list.append(element("p","Create your first dealer above.","access-note"));
            for (const row of dealers) {
                const item = element("div", "", "rate-item");
                const info = element("div", "", "dealer-info");
                info.append(element("strong", row.username));
                if (row.contact) {
                    const {full_name, shop_name, city, phone} = row.contact;
                    info.append(
                        element("small", shop_name + " · " + city),
                        element("small", full_name + " · " + phone),
                        element("small", "Self-registered · Mobile unverified", "self-registered")
                    );
                }
                item.append(info,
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
                    dealer.onchange?.();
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
            if (action === "saveRate") {
                rateForm.reset();
                get("dealerCheck").textContent = "";
            }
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
    function openLogin(created = "") {
        if (token) return showDashboard();
        get("loginError").textContent = "";
        get("createdMessage").textContent = created
            ? "Account created. Enter your password to log in." : "";
        if (created) get("username").value = created;
        login.showModal();
        get(created ? "password" : "username").focus();
    }
    function openRegister() {
        if (token || registration.open || loginForm.querySelector("button").disabled) return;
        login.close();
        get("registerError").textContent = "";
        registration.showModal();
        registration.querySelector(".modal-content").scrollTop = 0;
        get("regFullName").focus({preventScroll:true});
    }
    entries.forEach(entry => entry.onclick = () => openLogin());
    document.querySelectorAll("[data-register]").forEach(entry => entry.onclick = openRegister);
    get("backToLogin").onclick = () => {
        registration.close();
        openLogin();
    };
    registerForm.onsubmit = async event => {
        event.preventDefault();
        const submit = registerForm.querySelector("button");
        if (submit.disabled) return;
        const message = get("registerError");
        const username = get("regUsername").value.trim().toLowerCase();
        const phone = get("regPhone").value.replace(/[\s()-]/g,"").replace(/^(?:\+91|91)(?=\d{10}$)/,"");
        const password = get("regPassword").value;
        message.textContent = "";
        if (!/^[6-9]\d{9}$/.test(phone)) {
            message.textContent = "Enter a 10-digit Indian mobile number.";
            return;
        }
        if (!/^[a-z0-9][a-z0-9._-]{2,31}$/.test(username)) {
            message.textContent = "Choose a username matching the rules above.";
            return;
        }
        if (password !== get("regConfirm").value) {
            message.textContent = "The passwords do not match. Enter them again.";
            get("regConfirm").value = "";
            get("regConfirm").focus();
            return;
        }
        if (password.trim().length < 12 || new TextEncoder().encode(password).length > 72) {
            message.textContent = "Use at least 12 characters and at most 72 bytes.";
            return;
        }
        const version = ++revision;
        submit.disabled = true;
        get("backToLogin").disabled = true;
        submit.textContent = "CREATING ACCOUNT…";
        try {
            const result = await request("register", {
                fullName:get("regFullName").value.trim(), shopName:get("regShop").value.trim(),
                city:get("regCity").value.trim(), phone, username, password
            }, "");
            if (!result.ok) throw new Error("Could not create the account.");
            if (version !== revision || !registration.open) return;
            registration.close();
            openLogin(username);
        } catch (error) {
            if (version === revision && registration.open) message.textContent = error.message;
        } finally {
            submit.disabled = false;
            get("backToLogin").disabled = false;
            submit.textContent = "CREATE DEALER ACCOUNT ↗";
        }
    };
    registration.onclose = () => {
        if (registration.open) return;
        registerForm.reset();
        if (location.hash === "#register") history.replaceState(null,"",location.pathname + location.search);
    };
    window.addEventListener("hashchange", () => {
        if (location.hash === "#register") openRegister();
        else if (registration.open) registration.close();
    });
    if (location.hash === "#register") openRegister();
    loginForm.onsubmit = async event => {
        event.preventDefault();
        const submit = loginForm.querySelector("button");
        if (submit.disabled) return;
        const version = ++revision;
        submit.disabled = true;
        submit.textContent = "SIGNING IN…";
        get("createdMessage").textContent = "";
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
            publicRegister.hidden = true;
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
    for (const dialog of [login,dashboard,registration]) {
        dialog.querySelector("[data-close]").onclick = () => dialog.close();
        dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
    }
    login.onclose = () => { if (!login.open) get("password").value = ""; };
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

(()=>{const pairs=[["Home","होम"],["Products","उत्पाद"],["Daily Rates","आज के भाव"],["Dealers","डीलर्स"],["About","हमारे बारे में"],["Contact","संपर्क"],["Dealer Portal ↗","डीलर पोर्टल ↗"],["Wonder Cement distributor","वंडर सीमेंट वितरक"],["Your trusted cement","आपका विश्वसनीय सीमेंट"],["supply partner.","आपूर्ति साथी।"],["Serving Balotra, Rajasthan","बालोतरा, राजस्थान में सेवारत"],["Explore Products","उत्पाद देखें"],["Contact Us","संपर्क करें"],["Business owner","व्यवसाय के मालिक"],["Today's Rates","आज के भाव"],["Check latest prices","नवीनतम भाव देखें"],["Dealer Portal","डीलर पोर्टल"],["Access your account","अपना खाता खोलें"],["Place Order","ऑर्डर करें"],["Cement supply enquiry","सीमेंट आपूर्ति की पूछताछ"],["Join Our Network","हमसे जुड़ें"],["Dealer registration","डीलर पंजीकरण"],["Our products","हमारे उत्पाद"],["Check daily rates","आज के भाव देखें"],["Daily cement rates","सीमेंट के दैनिक भाव"],["Customer enquiry","ग्राहक पूछताछ"],["Ask us for today’s price and availability on WhatsApp.","आज के भाव और उपलब्धता के लिए WhatsApp पर पूछें।"],["Get Today's Rate ↗","आज का भाव जानें ↗"],["Private dealer rates","डीलर्स के निजी भाव"],["Log in to see the rates assigned to your account.","अपने खाते के निर्धारित भाव देखने के लिए लॉगिन करें।"],["Dealer Login ↗","डीलर लॉगिन ↗"],["Register as a Dealer ↗","डीलर पंजीकरण करें ↗"],["Our dealer network","हमारा डीलर नेटवर्क"],["Sub dealers","सब डीलर्स"],["Register your shop and view your individual cement rates.","अपनी दुकान पंजीकृत करें और अपने सीमेंट भाव देखें।"],["Retail customers","खुदरा ग्राहक"],["Check availability and place orders directly on WhatsApp.","WhatsApp पर उपलब्धता जानें और ऑर्डर करें।"],["Business partners","व्यापारिक साझेदार"],["Contact us to discuss regular supply for your projects.","नियमित सीमेंट आपूर्ति के लिए संपर्क करें।"],["About the owner","मालिक के बारे में"],["Contact us","संपर्क करें"],["For orders, prices, delivery and dealer enquiries.","ऑर्डर, भाव, डिलीवरी और डीलर पूछताछ के लिए।"],["Your Name","आपका नाम"],["Mobile Number","मोबाइल नंबर"],["Product Enquiry","उत्पाद पूछताछ"],["Today's Rate","आज का भाव"],["Place an Order","ऑर्डर करें"],["Dealer Partnership","डीलर साझेदारी"],["Your Message","आपका संदेश"],["Send Enquiry ↗","पूछताछ भेजें ↗"],["BACK TO TOP ↑","ऊपर जाएँ ↑"],["Welcome back","स्वागत है"],["Username","यूज़रनेम"],["Password","पासवर्ड"],["Enter username","यूज़रनेम दर्ज करें"],["Enter password","पासवर्ड दर्ज करें"],["LOGIN ↗","लॉगिन ↗"],["New dealer?","नए डीलर हैं?"],["Full name","पूरा नाम"],["Shop / business name","दुकान / व्यवसाय का नाम"],["Mobile number","मोबाइल नंबर"],["City / village","शहर / गाँव"],["Choose a username","यूज़रनेम चुनें"],["Confirm password","पासवर्ड की पुष्टि करें"],["Your full name","आपका पूरा नाम"],["Your shop name","आपकी दुकान का नाम"],["10-digit Indian number","10 अंकों का मोबाइल नंबर"],["At least 12 characters","कम से कम 12 अक्षर"],["Repeat password","पासवर्ड दोबारा दर्ज करें"],["CREATE DEALER ACCOUNT ↗","डीलर खाता बनाएँ ↗"],["Already registered?","पहले से पंजीकृत हैं?"],["Log in ↗","लॉगिन ↗"],["Refresh ↻","रिफ्रेश ↻"],["Logout","लॉगआउट"],["Manage sub dealers","सब डीलर्स प्रबंधित करें"],["Update Dealer Rate","डीलर भाव अपडेट करें"],["SAVE RATE","भाव सेव करें"],["Available Dealer Rates","उपलब्ध डीलर भाव"],["View Details →","विवरण देखें →"],["Enquire on WhatsApp ↗","WhatsApp पर पूछें ↗"],["Key benefits","मुख्य फायदे"],["Recommended applications","उपयोग"],["Enquire for Today's Price ↗","आज का भाव पूछें ↗"],["Versatile cement for general construction, plastering and lasting durability.","सामान्य निर्माण, प्लास्टर और टिकाऊपन के लिए सीमेंट।"],["High early strength for structural concrete, columns and beams.","कॉलम, बीम और संरचनात्मक कंक्रीट के लिए शुरुआती मजबूती।"],["Premium blended cement for high-strength RCC and slab work.","आरसीसी और स्लैब कार्य के लिए प्रीमियम सीमेंट।"],["Premium cement for smooth finishes, improved coverage and durable construction.","बेहतर फिनिश और टिकाऊ निर्माण के लिए प्रीमियम सीमेंट।"],["Good workability","काम करने में आसानी"],["Long-term durability","लंबे समय तक टिकाऊपन"],["High early strength","शुरुआती मजबूती"],["General concrete, masonry and plastering.","सामान्य कंक्रीट, चिनाई और प्लास्टर।"],["Portland Pozzolana Cement","पोर्टलैंड पोज़ोलाना सीमेंट"],["Premium cement","प्रीमियम सीमेंट"],["Ordinary Portland Cement – 53 Grade","ऑर्डिनरी पोर्टलैंड सीमेंट – 53 ग्रेड"],["Confirm technical specifications on the current product bag or manufacturer datasheet before use.","उपयोग से पहले बैग या निर्माता की तकनीकी जानकारी देखें।"]];pairs.push(...[["Residential construction: suitable for general concrete work such as floors and foundations where specified. Masonry: used in mortar for brick and block walls. Plastering: suitable for internal and external wall finishes. Durability: pozzolanic cement can help reduce permeability when correctly mixed and cured.","आवासीय निर्माण: निर्धारित मिश्रण के अनुसार फर्श और नींव के सामान्य कंक्रीट कार्य में उपयोग। चिनाई: ईंट और ब्लॉक की दीवारों के मसाले में उपयोग। प्लास्टर: अंदर और बाहर की दीवारों की फिनिशिंग में उपयोग। सही मिश्रण और तराई से पानी की पारगम्यता कम करने में मदद मिल सकती है।"],["Structural RCC: beams, columns, slabs and foundations when specified in the structural design. Precast concrete: useful where early strength is important for production schedules. Commercial construction: suitable for engineered concrete mixes requiring OPC 53 grade. Concrete strength depends on mix design, workmanship and curing, not cement grade alone.","संरचनात्मक आरसीसी: इंजीनियर के डिजाइन के अनुसार बीम, कॉलम, स्लैब और नींव में उपयोग। प्रीकास्ट कंक्रीट: जहाँ शुरुआती मजबूती महत्वपूर्ण हो। व्यावसायिक निर्माण: ओपीसी 53 ग्रेड वाले निर्धारित कंक्रीट मिश्रण में उपयोग। कंक्रीट की मजबूती मिश्रण, कारीगरी और तराई पर भी निर्भर करती है।"],["Roof and slab work: consider for engineered concrete mixes where the product datasheet permits. Residential and commercial projects: may be considered for beams, columns and other RCC elements with engineer approval. General concrete: select the mix and curing method according to the project requirements and current manufacturer guidance.","छत और स्लैब: निर्माता की तकनीकी जानकारी में अनुमति होने पर निर्धारित कंक्रीट मिश्रण में उपयोग। आवासीय और व्यावसायिक निर्माण: इंजीनियर की मंजूरी से बीम, कॉलम और अन्य आरसीसी कार्य में उपयोग। सामान्य कंक्रीट: परियोजना और निर्माता के निर्देशों के अनुसार मिश्रण और तराई चुनें।"],["Brick and block masonry: consider for mortar mixes appropriate to the wall design. Wall finishing: internal and external plastering where the manufacturer recommends it. Residential renovation: suitable applications may include repairs and general building work, subject to compatibility. Concrete work: use only where the cement type meets the project specification.","ईंट और ब्लॉक की चिनाई: दीवार के डिजाइन के अनुसार मसाले में उपयोग। दीवार की फिनिशिंग: निर्माता की सलाह के अनुसार अंदर और बाहर प्लास्टर में उपयोग। मकान की मरम्मत: सामग्री की अनुकूलता के अनुसार सामान्य मरम्मत और निर्माण कार्य। कंक्रीट: परियोजना के निर्धारित सीमेंट प्रकार के अनुसार ही उपयोग करें।"]]);const map=new Map(pairs),reverse=new Map(pairs.map(([a,b])=>[b,a]));let lang="en";const dlg=document.getElementById("languageDialog");const original=new WeakMap();function translate(){const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){if(n.parentElement.closest("script,style,#languageDialog,#languageSwitch"))continue;const t=n.nodeValue.trim();if(!t)continue;const v=lang==="hi"?map.get(t):reverse.get(t);if(v)n.nodeValue=n.nodeValue.replace(t,v);}document.querySelectorAll("[placeholder]").forEach(el=>{const t=el.getAttribute("placeholder");const v=lang==="hi"?map.get(t):reverse.get(t);if(v)el.setAttribute("placeholder",v);});document.documentElement.lang=lang;}function choose(l){lang=l;translate();dlg.close();}dlg.querySelectorAll("[data-language]").forEach(b=>b.onclick=()=>choose(b.dataset.language));document.getElementById("languageSwitch").onclick=()=>dlg.showModal();dlg.addEventListener("cancel",e=>{e.preventDefault();choose(lang)});new MutationObserver(()=>{if(lang==="hi")translate()}).observe(document.body,{childList:true,subtree:true,characterData:true});try{localStorage.removeItem("gcsLanguage")}catch{}dlg.showModal();})();