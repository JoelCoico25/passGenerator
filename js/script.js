const generatePassword = document.getElementById('generate-btn');
const passwordList = document.getElementById('history-wrapper');
const lenghtChars = document.getElementById('lenght-chars');
const displayPassword = document.querySelector('.generator-wrapper-box span');
const uppercaseCheckbox = document.getElementById('uppercase-letters');
const lowercaseCheckbox = document.getElementById('lowercase-letters');
const numbersCheckbox = document.getElementById('numbers');
const symbolsCheckbox = document.getElementById('symbols');

import { HistoryItem } from '../components/HistoryItem.js';
import { saveHistory, getHistory, clearHistory } from './storage.js';

/**
 * Generates a random password based on specified criteria.
 * @param {number} length - The length of the password.
 * @param {boolean} useUpper - Include uppercase letters.
 * @param {boolean} useLower - Include lowercase letters.
 * @param {boolean} useNumbers - Include numbers.
 * @param {boolean} useSymbols - Include symbols.
 * @returns {string} The generated password.
 */
const generateRandomPassword = (length, useUpper, useLower, useNumbers, useSymbols) => {
    let charset = '';
    if (useUpper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (useLower) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (useNumbers) charset += '0123456789';
    if (useSymbols) charset += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    if (charset === '') return '';

    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password += charset[randomIndex];
    }
    return password;
};

/**
 * Main function to handle password generation and UI updates.
 */
const generarContainer = () => {
    const length = parseInt(lenghtChars.value);
    const hasUpper = uppercaseCheckbox.checked;
    const hasLower = lowercaseCheckbox.checked;
    const hasNumbers = numbersCheckbox.checked;
    const hasSymbols = symbolsCheckbox.checked;

    if (!hasUpper && !hasLower && !hasNumbers && !hasSymbols) {
        alert('Please select at least one character type.');
        return;
    }

    const password = generateRandomPassword(length, hasUpper, hasLower, hasNumbers, hasSymbols);
    displayPassword.textContent = password;

    passwordList.prepend(HistoryItem(password, 'Generated', './assets/copy-icon.svg'));
    saveHistory(password);
}

generatePassword.addEventListener('click', generarContainer);
lenghtChars.addEventListener('input', (e) => {
    rangeValue.textContent = e.target.value;
});

const copyButton = document.querySelector('.generator-wrapper-copy button');

// Copy password to clipboard
copyButton.addEventListener('click', () => {
    const password = displayPassword.textContent;
    if (password) {
        navigator.clipboard.writeText(password).then(() => {
            alert('Password copied to clipboard!');
        }).catch(err => {
            console.error('Failed to copy: ', err);
        });
    }
});



const clearHistoryBtn = document.getElementById('clear-history');

clearHistoryBtn.addEventListener('click', () => {
    clearHistory();
    passwordList.innerHTML = '';
});

/**
 * Loads password history from localStorage and renders it.
 */
const loadHistory = () => {
    const history = getHistory();
    history.forEach(password => {
        passwordList.appendChild(HistoryItem(password, 'Generated', './assets/copy-icon.svg'));
    });
};

loadHistory();
