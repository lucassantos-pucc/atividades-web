export function validarCEP(){
    let cep = document.getElementById("cep").value;
    let mensagem = document.getElementById("mensagem");

    // Remove o hífen
    cep = cep.replace("-", "");

    // Verifica se o campo está vazio
    if (cep == "") {
        mensagem.textContent = "Por favor, informe o CEP.";
        mensagem.className = "mb-3 mensagem-erro";
        return;
    }
    else if (cep.length != 8) {
        mensagem.textContent = "CEP inválido! Digite 8 números.";
        mensagem.className = "mb-3 mensagem-erro";
        return;
    }
    else if (!/^[0-9]+$/.test(cep)) { //usa o /^[0-9]+$/.test() para verificar se o CEP tem somente numeros, usamos o ! para inverter a resposta.
        mensagem.textContent = "CEP inválido! Digite apenas números.";
        mensagem.className = "mb-3 mensagem-erro";
        return;
    }
    else {
        mensagem.textContent = "CEP válido!";
        mensagem.className = "mb-3 mensagem-sucesso";
        return cep;
    }
}