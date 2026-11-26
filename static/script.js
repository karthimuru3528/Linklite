
const longUrlInput = document.getElementById("longUrl");
const result = document.getElementById("result");
const shortUrlElement = document.getElementById("shortUrl");
const message = document.getElementById("message");
const shortenBtn = document.getElementById("shortenBtn");

let currentShortUrl = "";

// Get saved history
function getHistory() {
    return JSON.parse(localStorage.getItem("linkHistory") || "[]");
}

// Save history
function saveHistory(history) {
    localStorage.setItem("linkHistory", JSON.stringify(history));
}

// Shorten URL
async function shortenURL() {

    const longUrl = longUrlInput.value.trim();

    message.textContent = "";
    result.classList.add("hidden");

    if (!longUrl) {
        message.textContent = "Please enter a URL first!";
        return;
    }

    shortenBtn.disabled = true;
    shortenBtn.textContent = "Generating your link...";

    try {

        const response = await fetch("/shorten", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                url: longUrl
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to shorten URL.");
        }

        currentShortUrl = data.short_url;

        shortUrlElement.href = currentShortUrl;
        shortUrlElement.textContent = currentShortUrl;

        document.getElementById("visitBtn").href = currentShortUrl;

        // Store in browser history
        const history = getHistory();

        history.unshift({
            original: data.original_url,
            short: data.short_url,
            date: new Date().toLocaleString()
        });

        saveHistory(history.slice(0, 10));

        result.classList.remove("hidden");

        updateHistory();
        updateStats();

        longUrlInput.value = "";

    } catch (error) {

        message.textContent = error.message;

    } finally {

        shortenBtn.disabled = false;
        shortenBtn.innerHTML = 'Shorten URL <span>→</span>';

    }
}

// Copy current URL
async function copyURL() {

    if (!currentShortUrl) return;

    try {
        await navigator.clipboard.writeText(currentShortUrl);

        const copyBtn = document.getElementById("copyBtn");
        copyBtn.textContent = "Copied ✓";

        setTimeout(() => {
            copyBtn.textContent = "Copy";
        }, 2000);

    } catch (error) {
        message.textContent = "Unable to copy. Please copy the link manually.";
    }
}

// Copy a history URL
async function copyHistoryURL(url, button) {

    try {
        await navigator.clipboard.writeText(url);

        button.textContent = "Copied ✓";

        setTimeout(() => {
            button.textContent = "Copy";
        }, 2000);

    } catch (error) {
        alert("Unable to copy URL.");
    }
}

// Display recent history
function updateHistory() {

    const history = getHistory();
    const historyList = document.getElementById("historyList");

    if (history.length === 0) {

        historyList.innerHTML = `
            <div class="empty-history">
                <span>🔗</span>
                <p>No links created yet.</p>
                <small>Your shortened links will appear here.</small>
            </div>
        `;

        return;
    }

    historyList.innerHTML = "";

    history.forEach(item => {

        const row = document.createElement("div");
        row.className = "history-item";

        const info = document.createElement("div");
        info.className = "history-info";

        const link = document.createElement("a");
        link.href = item.short;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = item.short;

        const original = document.createElement("p");
        original.textContent = item.original;

        const date = document.createElement("p");
        date.textContent = "Created: " + item.date;

        info.append(link, original, date);

        const actions = document.createElement("div");
        actions.className = "history-actions";

        const copyButton = document.createElement("button");
        copyButton.textContent = "Copy";

        copyButton.addEventListener("click", () => {
            copyHistoryURL(item.short, copyButton);
        });

        const visitButton = document.createElement("button");
        visitButton.textContent = "Visit ↗";

        visitButton.addEventListener("click", () => {
            window.open(item.short, "_blank", "noopener,noreferrer");
        });

        actions.append(copyButton, visitButton);
        row.append(info, actions);

        historyList.appendChild(row);

    });
}

// Update total links
function updateStats() {

    const history = getHistory();

    document.getElementById("totalLinks").textContent =
        history.length;
}

// Clear history
function clearHistory() {

    if (confirm("Are you sure you want to clear your link history?")) {

        localStorage.removeItem("linkHistory");

        updateHistory();
        updateStats();
    }
}

// Load saved data when page opens
updateHistory();
updateStats();
