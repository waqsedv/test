// Tab switching functionality
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const form = document.getElementById('signinForm');

    // Tab switching
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Get the tab type
            const tabType = this.getAttribute('data-tab');

            // Update form based on tab (you can expand this later)
            if (tabType === 'signup') {
                console.log('Switched to Signup tab');
                // Here you can add logic to show signup fields
            } else {
                console.log('Switched to Sign In tab');
                // Here you can add logic to show signin fields
            }
        });
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('email').value;

        // Basic validation
        if (!email) {
            alert('Please enter your email address');
            return;
        }

        if (!isValidEmail(email)) {
            alert('Please enter a valid email address');
            return;
        }

        console.log('Form submitted with email:', email);
        alert('Login functionality will be implemented here!');
    });

    // Social login buttons
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(button => {
        button.addEventListener('click', function() {
            const provider = this.classList.contains('google') ? 'Google' :
                           this.classList.contains('apple') ? 'Apple' :
                           'Facebook';
            console.log(`Login with ${provider} clicked`);
            alert(`${provider} login will be implemented here!`);
        });
    });

    // Email validation with visual feedback
    const emailInput = document.getElementById('email');
    const inputWrapper = emailInput.closest('.input-wrapper');
    const checkIcon = inputWrapper.querySelector('.input-check');

    emailInput.addEventListener('input', function() {
        if (isValidEmail(this.value)) {
            checkIcon.style.opacity = '1';
        } else {
            checkIcon.style.opacity = '0';
        }
    });

    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
});

// Add smooth animations on load
window.addEventListener('load', function() {
    document.querySelector('.login-content').style.animation = 'fadeInUp 0.6s ease-out';
    document.querySelector('.safe-image').style.animation = 'fadeInUp 0.8s ease-out, float 6s ease-in-out 0.8s infinite';
});

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
