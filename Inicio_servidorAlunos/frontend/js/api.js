/*
  Arquivo: api.js
  Responsabilidade: concentrar as chamadas para a API.

  Backend esperado:
  http://localhost:3000

  Rotas disponíveis no backend:
  GET    /alunos
  GET    /alunos?situacao=Ativo
  GET    /alunos/:ra
  POST   /alunos
  PUT    /alunos/:ra
  DELETE /alunos/:ra
*/

const API_BASE_URL = "http://localhost:3000";

async function listarAlunosApi(situacao = "") {
  // TODO Aula 09:
  // 1. Montar a URL /alunos ou /alunos?situacao=...
  // 2. Fazer fetch com método GET
  // 3. Converter resposta para JSON
  // 4. Retornar a lista de alunos

  let url = `${API_BASE_URL}/alunos`;

  if(situacao){
    url+= `?situacao=${encodeURLComponent(situacao)}`;
  }


  const resposta = await fetch(url);

  return await tratarRespostaAPI(resposta);
}

async function tratarRespostaAPI(resposta){
  const dados = await resposta.json();

  if(!resposta.ok){
    const mensagem = dados.mensagem || "Erro na requisição"; // se n tiver o camp mensagem na requisição faz o "Erro na requisicao"
    throw new Error(mensagem); //mostra o erro e para o programa
  }

  return dados;
}

async function buscarAlunoApi(ra) {
  // TODO Aula 09:
  // GET http://localhost:3000/alunos/:ra
  
  const resposta = await fetch(`${API_BASE_URL}/alunos/${ra}`);
  return await tratarRespostaAPI(resposta);

}

async function cadastrarAlunoApi(aluno) {
  // TODO Aula 09:
  // POST http://localhost:3000/alunos
  // headers: { "Content-Type": "application/json" }
  // body: JSON.stringify(aluno)

  const resposta = await fetch(`${API_BASE_URL}/alunos`,
    {
      method: "POST",
      headers: {
        "Content-Type" : "application/json"
      },
      body: JSON.stringify(aluno)
    }
  );
  return await tratarRespostaAPI(resposta);
}

async function atualizarAlunoApi(ra, aluno) {
  // TODO Aula 09:
  // PUT http://localhost:3000/alunos/:ra
  // headers: { "Content-Type": "application/json" }
  // body: JSON.stringify(aluno)

  const resposta = await fetch(`${API_BASE_URL}/alunos/${ra}`,
    {
      method: "PUT",
      headers: {
        "Content-Type" : "application/json"
      },
      body: JSON.stringify(aluno)
    }
  );
  return await tratarRespostaAPI(resposta);

}

async function inativarAlunoApi(ra) {
  // TODO Aula 09:
  // DELETE http://localhost:3000/alunos/:ra
  
  const resposta = await fetch(`${API_BASE_URL}/alunos/${ra}`,
    {
      method: "DELETE",
    }
  );
  return await tratarRespostaAPI(resposta);
}
