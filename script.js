// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initPhoneInput();
});

// Phone Input
function initPhoneInput() {
    const phoneInput = document.getElementById('phone');
    window.phoneInput = window.intlTelInput(phoneInput, {
        initialCountry: "us",
        separateDialCode: true,
        preferredCountries: ["us", "my", "sg", "gb", "au"],
        utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js"
    });
}

// Navigation
function proceedToPayment() {
    if (!validateForm()) return;
    
    document.querySelector('.customer-form .form-section').classList.add('hidden');
    document.getElementById('paymentSection').classList.remove('hidden');
    
    // Update progress steps
    document.querySelectorAll('.step')[2].classList.add('active');
}

function goBackToInfo() {
    document.getElementById('paymentSection').classList.add('hidden');
    document.querySelector('.customer-form .form-section').classList.remove('hidden');
    
    // Update progress steps
    document.querySelectorAll('.step')[2].classList.remove('active');
}

// Validation
function validateForm() {
    let valid = true;
    
    // Clear errors
    document.querySelectorAll('.error').forEach(el => {
        el.textContent = '';
    });
    
    // Validate name
    const name = document.getElementById('fullName').value.trim();
    if (!name) {
        showError('name-error', 'Please enter your full name');
        valid = false;
    }
    
    // Validate email
    const email = document.getElementById('email').value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError('email-error', 'Please enter a valid email');
        valid = false;
    }
    
    // Validate phone
    if (!window.phoneInput.isValidNumber()) {
        showError('phone-error', 'Please enter a valid phone number');
        valid = false;
    }
    
    // Validate address
    const address1 = document.getElementById('address1').value.trim();
    if (!address1) {
        showError('address1-error', 'Please enter your address');
        valid = false;
    }
    
    return valid;
}

// Payment Methods
let selectedPayment = '';

function selectPayment(method) {
    selectedPayment = method;
    
    // Hide all payment details
    document.querySelectorAll('.payment-details').forEach(el => {
        el.classList.add('hidden');
    });
    
    // Show selected details
    document.getElementById(method + 'Details').classList.remove('hidden');
    
    // Update radio buttons
    document.getElementById(method === 'card' ? 'creditCard' : method).checked = true;
}

// Complete Payment
function completePayment() {
    if (!selectedPayment) {
        alert('Please select a payment method');
        return;
    }
    
    // Validate card details if needed
    if (selectedPayment === 'card' && !validateCard()) {
        return;
    }
    
    // Validate bank selection
    if (selectedPayment === 'bank') {
        const bank = document.getElementById('bankSelect').value;
        if (!bank) {
            alert('Please select your bank');
            return;
        }
    }
    
    // Simulate payment processing
    const btn = document.querySelector('.btn-pay');
    const originalText = btn.textContent;
    btn.textContent = 'Processing...';
    btn.disabled = true;
    
    setTimeout(() => {
        showSuccessModal();
        btn.textContent = originalText;
        btn.disabled = false;
    }, 1500);
}

function validateCard() {
    const cardNum = document.getElementById('cardNumber').value.replace(/\s/g, '');
    const expiry = document.getElementById('expiry').value;
    const cvv = document.getElementById('cvv').value;
    
    if (!/^\d{16}$/.test(cardNum)) {
        alert('Please enter a valid 16-digit card number');
        return false;
    }
    
    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
        alert('Please enter expiry date in MM/YY format');
        return false;
    }
    
    if (!/^\d{3,4}$/.test(cvv)) {
        alert('Please enter valid CVV');
        return false;
    }
    
    return true;
}

// Success Modal
function showSuccessModal() {
    // Update modal info
    const orderId = '404-' + Math.floor(Math.random() * 10000);
    document.getElementById('orderId').textContent = orderId;
    
    const methodMap = {
        'card': 'Credit Card',
        'paypal': 'PayPal',
        'bank': 'Online Banking'
    };
    document.getElementById('paidMethod').textContent = methodMap[selectedPayment];
    
    // Update progress steps
    document.querySelectorAll('.step')[3].classList.add('active');
    
    // Show modal
    document.getElementById('successModal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('successModal').classList.add('hidden');
    // Redirect to Wix
    window.location.href = 'https://www.wix.com';
}

// Helper Functions
function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
    }
}

// Wix Cart Integration Simulation
function loadFromWix() {
    // This would normally fetch from Wix URL parameters
    console.log('Loading cart data from Wix...');
}