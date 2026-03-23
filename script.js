// Captura o formulário

document
.getElementById("formContato")
.addEventListener("submit", function (event) {

    // Impede envio padrão
    event.preventDefault();

    // Captura valores

    let nome =
    document.getElementById("nome").value;

    let email =
    document.getElementById("email").value;

    let mensagem =
    document.getElementById("mensagem").value;

    // Verificação se campos estão vazios

    if (
        nome == "" ||
        email == "" ||
        mensagem == ""
    ) {

        alert(
        "Preencha todos os campos!"
        );

        return;
    }

    // Validação simples de email

    if (
        !email.includes("@") ||
        !email.includes(".")
    ) {

        alert(
        "Digite um email válido!"
        );

        return;
    }

    // Simulação de envio

    alert(
    "Mensagem enviada com sucesso!"
    );

    // Limpa campos

    document
    .getElementById("formContato")
    .reset();

});