function validateForm(event) {
    event.preventDefault();

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const errorMessages = document.querySelectorAll('.error-message');
    const successMessage = document.getElementById('success-message');

    // Clear previous error messages
    errorMessages.forEach(msg => msg.textContent = '');
    successMessage.textContent = '';

    let isValid = true;

    // Validate Name
    if (nameInput.value.trim() === '') {
        document.getElementById('name-error').textContent = 'Name is required.';
        isValid = false;
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === '') {
        document.getElementById('email-error').textContent = 'Email is required.';
        isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
        document.getElementById('email-error').textContent = 'Please enter a valid email address.';
        isValid = false;
    }

    // Validate Message
    if (messageInput.value.trim() === '') {
        document.getElementById('message-error').textContent = 'Message is required.';
        isValid = false;
    }

    // If the form is valid, show success message
    if (isValid) {
        successMessage.textContent = 'Form submitted successfully!';
        // Here you can also handle form submission to a server if needed
    }
}

document.getElementById('contact-form').addEventListener('submit', validateForm);