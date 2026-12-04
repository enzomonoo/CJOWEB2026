
var estoqueForm = document.getElementById('estoque-form');
var estoqueSucesso = document.getElementById('estoque-sucesso');
var formEstoque = document.getElementById('form-notificar-estoque');
var emailInput = document.getElementById('estoque-email');
var erroForm = document.getElementById('estoque-erro');
var emailSucesso = document.getElementById('email-sucesso');
var botaoEditar = document.getElementById('alterar-email');

function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

formEstoque.addEventListener('submit', function (e) {
    e.preventDefault();

    var value = emailInput.value.trim();

    if (!isValidEmail(value)) {
        emailInput.classList.add('is-invalid');
        erroForm.hidden = false;
        return;
    }

    emailInput.classList.remove('is-invalid');
    erroForm.hidden = true;

    emailSucesso.textContent = value;

    estoqueForm.hidden = true;
    estoqueSucesso.hidden = false;
});

emailInput.addEventListener('input', function () {
    if (isValidEmail(emailInput.value.trim())) {
        emailInput.classList.remove('is-invalid');
        erroForm.hidden = true;
    }
});

botaoEditar.addEventListener('click', function () {
    estoqueSucesso.hidden = true;
    estoqueForm.hidden = false;

    emailInput.focus();
    emailInput.select();
});
