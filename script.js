document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuBtn.addEventListener('click', function() {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
    
    // Update last login time
    function updateLastLogin() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        document.getElementById('last-login').textContent = ${hours}:${minutes};
    }
    
    updateLastLogin();
    
    // Transfer Form Submission
    const transferForm = document.getElementById('transferForm');
    const securityModal = document.getElementById('securityModal');
    const closeModal = document.querySelector('.close-modal');
    
    transferForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const fromAccount = document.getElementById('fromAccount').value;
        const toAccount = document.getElementById('toAccount').value;
        const amount = document.getElementById('amount').value;
        const transferDate = document.getElementById('transferDate').value;
        const memo = document.getElementById('memo').value;
        
        // Basic validation
        if (!fromAccount  !toAccount  !amount || !transferDate) {
            alert('Please fill in all required fields');
            return;
        }
        
        if (fromAccount === toAccount) {
            alert('Cannot transfer to the same account');
            return;
        }
        
        // Show security verification modal
        securityModal.style.display = 'flex';
    });
    
    // Close modal
    closeModal.addEventListener('click', function() {
        securityModal.style.display = 'none';
    });
    
    window.addEventListener('click', function(e) {
        if (e.target === securityModal) {
            securityModal.style.display = 'none';
        }
    });
    
    // Verification method selection
    const methodOptions = document.querySelectorAll('.method-option');
    
    methodOptions.forEach(option => {
        option.addEventListener('click', function() {
            methodOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Code input auto-focus
    const codeInputs = document.querySelectorAll('.code-inputs input');
    
    codeInputs.forEach((input, index) => {
        input.addEventListener('input', function() {
            if (this.value.length === 1 && index < codeInputs.length - 1) {
                codeInputs[index + 1].focus();
            }
        });
        
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && this.value.length === 0 && index > 0) {
                codeInputs[index - 1].focus();
            }
        });
    });
    
    // Resend code button
    const btnResend = document.querySelector('.btn-resend');
    
    btnResend.addEventListener('click', function() {
        // In a real app, this would trigger a new code to be sent
        alert('A new verification code has been sent to your device.');
    });
    
    // Complete verification
    const verifyBtn = document.querySelector('.modal-footer .btn-primary');
    
    verifyBtn.addEventListener('click', function() {
        // Check if all code inputs are filled
        let allFilled = true;
        codeInputs.forEach(input => {
            if (!input.value) allFilled = false;
        });
        
        if (!allFilled) {
            alert('Please enter the complete verification code');
            return;
        }
        
        // In a real app, you would verify the code with your backend
        alert('Transfer successful! Your transaction is being processed.');
        securityModal.style.display = 'none';
        transferForm.reset();
    });
    
    // Logout button
    const logoutBtn = document.querySelector('.btn-logout');
    
    logoutBtn.addEventListener('click', function() {
        // In a real app, this would clear the session and redirect
        if (confirm('Are you sure you want to logout?')) {
            alert('You have been logged out. Redirecting to login page...');
            // window.location.href = 'login.html';
        }
    });
    
    // Responsive adjustments
    function handleResize() {
        if (window.innerWidth > 768) {
            navLinks.style.display = 'flex';
        } else {
            navLinks.style.display = 'none';
        }
    }
    
    window.addEventListener('resize', handleResize);
    handleResize();

});
