/**
 * Creates a DOM element for a password history item.
 * @param {string} item - The password string.
 * @param {string} user - The label/user associated (default 'Generated').
 * @param {string} icon - Path to the icon image.
 * @returns {HTMLLIElement} The list item element.
 */
function HistoryItem(item = "", user = "", icon = "") {

    const historyItem = document.createElement("li");
    historyItem.className = "history-item";
    const container = document.createElement("div");
    container.className = "container";
    historyItem.appendChild(container);
    const username = document.createElement("span");
    username.className = "username";
    username.textContent = user;
    const password = document.createElement("span");
    password.className = "password";
    password.textContent = item;
    container.appendChild(username);
    container.appendChild(password);

    const copyButton = document.createElement("button");
    copyButton.className = "copy-button";
    copyButton.ariaLabel = "Copy Password";
    copyButton.role = "button";
    copyButton.alt = "Copy Password";
    const iconElement = document.createElement("img");
    iconElement.src = icon;
    iconElement.alt = "Copy Password";
    copyButton.appendChild(iconElement);

    copyButton.addEventListener("click", () => {
        navigator.clipboard.writeText(item);
    });
    historyItem.appendChild(copyButton);
    return historyItem;
}

export { HistoryItem };
