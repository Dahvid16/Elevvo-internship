const form = document.getElementById('contact-form');
const formDivs = document.getElementsByClassName('input-div');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    let isValid = true;
    let firstErrorDiv = null;

    // Validate first name
    const firstNameInput = document.getElementById('firstName');
    const firstNameValue = firstNameInput.value.trim();
    firstNameInput.parentElement.classList.remove('error');
    // Only letters (no digits or special characters)
    if (!firstNameValue || !/^[A-Za-z]+$/.test(firstNameValue)) {
        firstNameInput.parentElement.classList.add('error');
        if (!firstErrorDiv) firstErrorDiv = firstNameInput.parentElement;
        isValid = false;
    }

    // Validate last name
    const lastNameInput = document.getElementById('last-name');
    const lastNameValue = lastNameInput.value.trim();
    lastNameInput.parentElement.classList.remove('error');
    if (!lastNameValue || !/^[A-Za-z]+$/.test(lastNameValue)) {
        lastNameInput.parentElement.classList.add('error');
        if (!firstErrorDiv) firstErrorDiv = lastNameInput.parentElement;
        isValid = false;
    }

    // Validate email
    const emailInput = document.getElementById('email-input');
    const emailValue = emailInput.value.trim();
    emailInput.parentElement.classList.remove('error');
    if (!emailValue || !emailValue.includes('@') || !emailValue.includes('.')) {
        emailInput.parentElement.classList.add('error');
        if (!firstErrorDiv) firstErrorDiv = emailInput.parentElement;
        isValid = false;
    }

    // Validate phone number
    const numberInput = document.getElementById('number-input');
    const numberValue = numberInput.value.trim();
    numberInput.parentElement.classList.remove('error');
    // Accept only digits (no spaces, no other characters)
    if (!numberValue || !/^\d+$/.test(numberValue)) {
        numberInput.parentElement.classList.add('error');
        if (!firstErrorDiv) firstErrorDiv = numberInput.parentElement;
        isValid = false;
    }

    // Validate subject
    const subjectInput = document.getElementById('select-input');
    subjectInput.parentElement.classList.remove('error');
    if (subjectInput.value === 'Subject' || !subjectInput.value) {
        subjectInput.parentElement.classList.add('error');
        if (!firstErrorDiv) firstErrorDiv = subjectInput.parentElement;
        isValid = false;
    }

    // Validate message
    const messageInput = document.getElementById('message-div');
    if (messageInput) messageInput.parentElement.classList.remove('error');
    const messageValue = messageInput ? messageInput.value.trim() : '';
    if (!messageValue) {
        if (messageInput) {
            messageInput.parentElement.classList.add('error');
            if (!firstErrorDiv) firstErrorDiv = messageInput.parentElement;
        }
        isValid = false;
    }

    // Validate consent checkbox
    const consentInput = document.getElementById('consent');
    if (consentInput) consentInput.parentElement.classList.remove('error');
    if (!consentInput.checked) {
        consentInput.parentElement.classList.add('error');
        if (!firstErrorDiv) firstErrorDiv = consentInput.parentElement;
        isValid = false;
    }

    // Scroll to first error if any
    if (!isValid && firstErrorDiv) {
        firstErrorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (isValid) {
        // Shows modal
        const modal = document.querySelector('.modal');
        if (modal) {
            modal.style.display = 'flex';
            setTimeout(() => {
                modal.style.display = 'none';
            }, 2000);
        }

        form.reset();
    }
});