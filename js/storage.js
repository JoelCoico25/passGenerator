const STORAGE_KEY = 'password_history';

/**
 * Retrieves the password history from localStorage.
 * @returns {Array} An array of history items.
 */
export const getHistory = () => {
    const history = localStorage.getItem(STORAGE_KEY);
    return history ? JSON.parse(history) : [];
};

/**
 * Saves a new item to the password history.
 * Limits the history to the last 50 items.
 * @param {string} historyItem - The password to save.
 */
export const saveHistory = (historyItem) => {
    const history = getHistory();
    history.unshift(historyItem);
    if (history.length > 50) {
        history.pop();
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
};

/**
 * Clears the entire password history from localStorage.
 */
export const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
};
