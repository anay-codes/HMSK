// JavaScript to handle user type selection and field switching
document.addEventListener('DOMContentLoaded', function() {
    const workerRadio = document.getElementById('worker');
    const providerRadio = document.getElementById('provider');
    const loginIdField = document.getElementById('loginId');
    const passwordField = document.getElementById('password');
    const loginIdLabel = document.querySelector('label[for="loginId"]');

    function switchFields() {
        if (workerRadio.checked) {
            // Migrant Worker selected - show phone/email field
            loginIdLabel.innerHTML = '📱 Phone Number or Email';
            loginIdField.placeholder = 'Enter your phone number or email';
            loginIdField.setAttribute('autocomplete', 'username');
            
        } else if (providerRadio.checked) {
            // Healthcare Provider selected - show ID field
            loginIdLabel.innerHTML = '🆔 Healthcare Provider ID';
            loginIdField.placeholder = 'Enter your healthcare provider ID';
            loginIdField.setAttribute('autocomplete', 'username');
        }
        
        // Clear the field when switching
        loginIdField.value = '';
        passwordField.value = '';
    }

    // Add event listeners to radio buttons
    workerRadio.addEventListener('change', switchFields);
    providerRadio.addEventListener('change', switchFields);

    // Initialize with default selection (migrant worker)
    switchFields();
});
