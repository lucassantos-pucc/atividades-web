import { validarCEP } from "./validarCEP.js";

async function buscarCEP(){
try{    
    let logradouro = document.getElementById("logradouro");
    let bairro = document.getElementById("bairro");
    let cidade = document.getElementById("cidade");
    let uf = document.getElementById("uf");
    let mensagem = document.getElementById("mensagem");


    const API_BASE = "https://viacep.com.br/ws";

    let cep = validarCEP();

    let url =`${API_BASE}/${cep}/json/`;

    const resposta = await fetch(url);
    const dados = await resposta.json();

    if(dados.erro){
    mensagem.textContent = "CEP não encontrado.";
    mensagem.className = "mb-3 mensagem-erro";

    logradouro.value = ""; 
    bairro.value = ""; 
    cidade.value = "";
    uf.value = "";

    return;
  }

  else{
    logradouro.value = dados.logradouro; 
    bairro.value = dados.bairro; 
    cidade.value = dados.localidade;
    uf.value = dados.uf;

    mensagem.textContent = "Endereço encontrado com sucesso!";
    mensagem.className = "mb-3 mensagem-sucesso";

    return;

  }
}

  catch (erro) {
    mensagem.textContent = "Não foi possível consultar o CEP. Tente novamente.";
    mensagem.className = "mb-3 mensagem-erro";
}

  

}

document.getElementById("btnBuscar").addEventListener("click", buscarCEP);