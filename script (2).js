document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });

        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
            });
        });
    }

    const workflowSteps = document.querySelectorAll('.step');
    
    workflowSteps.forEach(step => {
        step.addEventListener('mouseenter', () => {
            workflowSteps.forEach(s => s.classList.remove('active'));
            step.classList.add('active');
        });
    });

    const waitlistForm = document.getElementById('waitlistForm');
    const submitBtn = document.getElementById('waitlistSubmitBtn');
    const btnText = submitBtn?.querySelector('.btn-text');
    const spinner = submitBtn?.querySelector('.spinner');
    const formMessage = document.getElementById('formMessage');

    if (waitlistForm) {
        waitlistForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            btnText.classList.add('hidden');
            spinner.classList.remove('hidden');
            submitBtn.disabled = true;

            const formData = new FormData(waitlistForm);
            
            const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSdEN8iHuiGrkRAbQD0yyJC2YlnJqTd3sru_20A6E_qVuW-aTA/formResponse';

            fetch(googleFormUrl, {
                method: 'POST',
                mode: 'no-cors',
                body: formData
            })
            .then(() => {
                waitlistForm.reset();
                formMessage.textContent = 'Thank you! You have been added to the waitlist.';
                formMessage.className = 'form-message success';
                formMessage.classList.remove('hidden');
            })
            .catch((error) => {
                console.error('Error submitting form:', error);
                formMessage.textContent = 'Something went wrong. Please try again.';
                formMessage.className = 'form-message error';
                formMessage.classList.remove('hidden');
            })
            .finally(() => {
                btnText.classList.remove('hidden');
                spinner.classList.add('hidden');
                submitBtn.disabled = false;
                
                setTimeout(() => {
                    formMessage.classList.add('hidden');
                }, 5000);
            });
        });
    }
});