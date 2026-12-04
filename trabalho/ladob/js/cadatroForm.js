
const botaoProximo = document.querySelectorAll(".botao-proximo");
const botaoVoltar = document.querySelectorAll(".botao-anterior");
const passoCadastro = document.querySelectorAll(".passo");
const passoForm = document.querySelectorAll(".passo-form");
const linhaCadastro = document.querySelectorAll(".linha-cadastro");
const formCadastro = document.querySelector("#form-etapas");
let currentStep = 0;

botaoProximo.forEach((btn) => {
    btn.addEventListener("click", () => {
        const inputs = passoForm[currentStep].querySelectorAll("input[required]");

        let valid = true;

        inputs.forEach((input) => {
            if (!input.checkValidity()) {
                input.style.borderColor = "red";
                input.reportValidity();
                valid = false;
            } else {
                input.style.borderColor = "#d1d5db";
            }
        });

        if (currentStep === 0 && valid) {
            const emails = inputs[0].value.trim();
            const confirmarEmail = inputs[1].value.trim();

            if (emails !== confirmarEmail) {
                inputs[1].setCustomValidity("Os e-mails não coincidem.");
                inputs[1].reportValidity();
                valid = false;
            } else {
                inputs[1].setCustomValidity("");
            }
        }

        if (valid && currentStep < passoForm.length - 1) {
            currentStep++;
            updateForm();
        }
    });
});

botaoVoltar.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (currentStep > 0) {
            currentStep--;
            updateForm();
        }
    });
});

function updateForm() {

    passoForm.forEach((step, index) => {
        step.classList.toggle("active", index === currentStep);
    });

    passoCadastro.forEach((step, index) => {

        step.classList.toggle("active", index === currentStep);

        step.classList.toggle("completed", index < currentStep);
    });

    linhaCadastro.forEach((line, index) => {
        line.classList.toggle("completed", index < currentStep);
    });
}
formCadastro.addEventListener("submit", (event) => {
    event.preventDefault();
    if (currentStep !== passoForm.length - 1) {
        return;
    }
    window.location.href = "index.html";
});
