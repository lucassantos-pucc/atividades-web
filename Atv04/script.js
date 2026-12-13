const formulario = document.querySelector("#formReserva");

// CAMPOS
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoTelefone = document.querySelector("#telefone");
const campoNascimento = document.querySelector("#nascimento");
const campoCheckin = document.querySelector("#checkin");
const campoCheckout = document.querySelector("#checkout");
const campoHospedes = document.querySelector("#hospedes");
const campoQuarto = document.querySelector("#quarto");
const campoSenha = document.querySelector("#senha");
const campoConfirmacaoSenha = document.querySelector("#confirmacaoSenha");
const campoTermos = document.querySelector("#termos");

// MENSAGENS
const erroNome = document.querySelector("#erroNome");
const erroEmail = document.querySelector("#erroEmail");
const erroTelefone = document.querySelector("#erroTelefone");
const erroNascimento = document.querySelector("#erroNascimento");
const erroCheckin = document.querySelector("#erroCheckin");
const erroCheckout = document.querySelector("#erroCheckout");
const erroHospedes = document.querySelector("#erroHospedes");
const erroQuarto = document.querySelector("#erroQuarto");
const erroSenha = document.querySelector("#erroSenha");
const erroConfirmacaoSenha = document.querySelector("#erroConfirmacaoSenha");
const erroTermos = document.querySelector("#erroTermos");

// PAINEL DE SUCESSO
const painelResultado = document.querySelector("#painelResultado");

// CAMPOS COM ERRO
const camposComErro = [
    campoNome,
    campoEmail,
    campoTelefone,
    campoNascimento,
    campoCheckin,
    campoCheckout,
    campoHospedes,
    campoQuarto,
    campoSenha,
    campoConfirmacaoSenha,
    campoTermos
];

// MENSAGENS DE ERRO
const mensagensDeErro = [
    erroNome,
    erroEmail,
    erroTelefone,
    erroNascimento,
    erroCheckin,
    erroCheckout,
    erroHospedes,
    erroQuarto,
    erroSenha,
    erroConfirmacaoSenha,
    erroTermos
];

// MOSTRAR ERRO (exibe a caixa e adiciona a borda vermelha)
function mostrarErro(campo, elementoErro, mensagem) {
    campo.classList.add("is-invalid");
    elementoErro.innerText = mensagem;
    elementoErro.style.display = "block";
}

// LIMPAR ERROS (remove a borda vermelha e esconde as caixas)
function limparErros() {
    camposComErro.forEach(function (campo) {
        campo.classList.remove("is-invalid");
    });

    mensagensDeErro.forEach(function (elementoErro) {
        elementoErro.innerText = "";
        elementoErro.style.display = "none";
    });
}

// CALCULAR IDADE
function calcularIdade(dataNascimento) {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento + "T00:00:00");

    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();

    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        idade--;
    }

    return idade;
}

// DATA ATUAL
function obterDataAtual() {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    return ano + "-" + mes + "-" + dia;
}

// SUBMIT
formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    // Limpa erros anteriores
    limparErros();

    // Esconde o sucesso
    painelResultado.classList.add("d-none");

    let formularioValido = true;

    // NOME
    const nome = campoNome.value.trim();

    if (nome === "") {
        mostrarErro(campoNome, erroNome, "O nome é obrigatório.");
        formularioValido = false;
    } else if (nome.length < 5) {
        mostrarErro(campoNome, erroNome, "O nome deve possuir pelo menos 5 caracteres.");
        formularioValido = false;
    } else if (nome.split(/\s+/).length < 2) {
        mostrarErro(campoNome, erroNome, "Informe o nome completo, com pelo menos duas palavras.");
        formularioValido = false;
    }

    // E-MAIL
    if (campoEmail.value === "") {
        mostrarErro(campoEmail, erroEmail, "O e-mail é obrigatório.");
        formularioValido = false;
    } else if (!campoEmail.checkValidity()) {
        mostrarErro(campoEmail, erroEmail, "Informe um e-mail válido.");
        formularioValido = false;
    }

    // TELEFONE
    const telefone = campoTelefone.value.trim();

    if (telefone === "") {
        mostrarErro(campoTelefone, erroTelefone, "O telefone é obrigatório.");
        formularioValido = false;
    } else if (!/^[0-9]{11}$/.test(telefone)) {
        mostrarErro(campoTelefone, erroTelefone, "O telefone deve possuir exatamente 11 números.");
        formularioValido = false;
    }

    // NASCIMENTO
    if (campoNascimento.value === "") {
        mostrarErro(campoNascimento, erroNascimento, "Informe a data de nascimento.");
        formularioValido = false;
    } else {
        const idade = calcularIdade(campoNascimento.value);

        if (idade < 18) {
            mostrarErro(campoNascimento, erroNascimento, "O hóspede responsável deve possuir 18 anos ou mais.");
            formularioValido = false;
        }
    }

    // CHECK-IN
    const hoje = obterDataAtual();

    if (campoCheckin.value === "") {
        mostrarErro(campoCheckin, erroCheckin, "Informe a data de check-in.");
        formularioValido = false;
    } else if (campoCheckin.value < hoje) {
        mostrarErro(campoCheckin, erroCheckin, "O check-in não pode ser anterior à data atual.");
        formularioValido = false;
    }

    // CHECK-OUT
    if (campoCheckout.value === "") {
        mostrarErro(campoCheckout, erroCheckout, "Informe a data de check-out.");
        formularioValido = false;
    } else if (campoCheckin.value !== "" && campoCheckout.value <= campoCheckin.value) {
        mostrarErro(campoCheckout, erroCheckout, "O check-out deve ser posterior ao check-in.");
        formularioValido = false;
    }

    // HÓSPEDES
    const hospedes = Number(campoHospedes.value);

    if (campoHospedes.value === "") {
        mostrarErro(campoHospedes, erroHospedes, "Informe a quantidade de hóspedes.");
        formularioValido = false;
    } else if (hospedes < 1 || hospedes > 5 || !Number.isInteger(hospedes)) {
        mostrarErro(campoHospedes, erroHospedes, "A quantidade deve estar entre 1 e 5 hóspedes.");
        formularioValido = false;
    }

    // QUARTO
    if (campoQuarto.value === "") {
        mostrarErro(campoQuarto, erroQuarto, "Selecione um tipo de quarto.");
        formularioValido = false;
    } else {
        let capacidade = 0;

        if (campoQuarto.value === "Individual") {
            capacidade = 1;
        } else if (campoQuarto.value === "Duplo") {
            capacidade = 2;
        } else if (campoQuarto.value === "Família") {
            capacidade = 5;
        }

        if (hospedes > capacidade) {
            mostrarErro(campoQuarto, erroQuarto, "Esse quarto comporta no máximo " + capacidade + " pessoa(s).");
            formularioValido = false;
        }
    }

    // SENHA
    const senha = campoSenha.value;

    if (senha === "") {
        mostrarErro(campoSenha, erroSenha, "A senha é obrigatória.");
        formularioValido = false;
    } else if (senha.length < 8) {
        mostrarErro(campoSenha, erroSenha, "A senha deve possuir pelo menos 8 caracteres.");
        formularioValido = false;
    } else if (!/[A-Z]/.test(senha)) {
        mostrarErro(campoSenha, erroSenha, "A senha deve possuir pelo menos uma letra maiúscula.");
        formularioValido = false;
    } else if (!/[0-9]/.test(senha)) {
        mostrarErro(campoSenha, erroSenha, "A senha deve possuir pelo menos um número.");
        formularioValido = false;
    }

    // CONFIRMAÇÃO
    if (campoConfirmacaoSenha.value === "") {
        mostrarErro(campoConfirmacaoSenha, erroConfirmacaoSenha, "Confirme a senha.");
        formularioValido = false;
    } else if (campoConfirmacaoSenha.value !== campoSenha.value) {
        mostrarErro(campoConfirmacaoSenha, erroConfirmacaoSenha, "As senhas não são iguais.");
        formularioValido = false;
    }

    // TERMOS
    if (!campoTermos.checked) {
        mostrarErro(campoTermos, erroTermos, "Você precisa aceitar as condições da reserva.");
        formularioValido = false;
    }

    // RESULTADO
    if (formularioValido) {
        const reserva = {
            nome: campoNome.value,
            email: campoEmail.value,
            telefone: campoTelefone.value,
            checkin: campoCheckin.value,
            checkout: campoCheckout.value,
            hospedes: hospedes,
            quarto: campoQuarto.value
        };

        // JSON aparece no Console
        console.log(JSON.stringify(reserva, null, 2));

        // Mensagem de sucesso
        painelResultado.classList.remove("d-none");

        limparErros()
    }
});