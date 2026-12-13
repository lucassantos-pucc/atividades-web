"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
const PORT = 3000;
app.get("/", (req, res) => {
    res.send("Servidor funcionando!");
});
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
let musicas = [
    {
        id: 1,
        titulo: "Bohemian Rhapsody",
        artista: "Queen",
        genero: "Rock",
        anoLancamento: 1975,
        duracao: 354,
        situacao: "Ativa"
    },
    {
        id: 2,
        titulo: "Billie Jean",
        artista: "Michael Jackson",
        genero: "Pop",
        anoLancamento: 1982,
        duracao: 294,
        situacao: "Ativa"
    },
    {
        id: 3,
        titulo: "Garota de Ipanema",
        artista: "Tom Jobim",
        genero: "Bossa Nova",
        anoLancamento: 1962,
        duracao: 170,
        situacao: "Ativa"
    },
    {
        id: 4,
        titulo: "Lose Yourself",
        artista: "Eminem",
        genero: "Rap",
        anoLancamento: 2002,
        duracao: 326,
        situacao: "Inativa"
    }
];
let proximoId = 5;
// retornar todas as musicas cadastradas
//devera permitir filtros com req.query, pelo menos 2 filtros (seguir sugestoes) RETORNAR SOMENTE MUSICAS ATIVAS
app.get("/musicas", (req, res) => {
    const situacao = req.query.situacao;
    const genero = req.query.genero;
    let resultado = musicas;
    if (situacao) {
        resultado = resultado.filter((item) => item.situacao === situacao);
    }
    if (genero) {
        resultado = resultado.filter((item) => item.genero === genero);
    }
    return res.status(200).json(resultado);
});
//deverá buscar uma música específica pelo seu id | utilizar req.params  retornar 200 OK se existir, OU 404 not found
app.get("/musicas/:id", (req, res) => {
    const id = Number(req.params.id);
    const musica = musicas.find((item) => item.id === id);
    if (!musica) {
        return res.status(404).json({ mensagem: "Musica não encontrada." });
    }
    return res.status(200).json(musica);
});
//deverá cadastrar uma nova música. utilizar req.body | toda musica iniciar com situação ativa | id gerado automaticamente | se for cadastrada corretamente 201 created senão 400 bad request
//regras basicas de cadastro:
//Não deve ser possível cadastrar música sem título.
//Não deve ser possível cadastrar música sem artista.
//Não deve ser possível cadastrar música sem gênero.
//Não deve ser possível cadastrar música sem ano de lançamento.
//Não deve ser possível cadastrar música sem duração.
app.post("/musicas", (req, res) => {
    const { titulo, artista, genero, anoLancamento, duracao } = req.body;
    if (!titulo || !artista || !genero || !anoLancamento || !duracao) {
        return res.status(400).json({
            mensagem: "titulo, artista, genero, anoLancamento, duracao são obrigatorios"
        });
    }
    const novaMusica = {
        id: proximoId,
        titulo, artista, genero, anoLancamento, duracao,
        situacao: "Ativa"
    };
    musicas.push(novaMusica);
    proximoId++;
    return res.status(201).json(novaMusica);
});
//deverá atualizar as informações de uma música existente. | deve utilizar req.params e req.body| se existir 200, se n 404, se algum campo obrigatorio estiver ausente 400
app.put("/musicas/:id", (req, res) => {
    const id = Number(req.params.id);
    const musica = musicas.find((item) => item.id === id);
    if (!musica) {
        return res.status(404).json({ mensagem: "Musica não encontrada." });
    }
    const { titulo, artista, genero, anoLancamento, duracao } = req.body;
    if (!titulo || !artista || !genero || !anoLancamento || !duracao) {
        return res.status(400).json({
            mensagem: "titulo, artista, genero, anoLancamento, duracao são obrigatorios"
        });
    }
    musica.titulo = titulo;
    musica.artista = artista;
    musica.genero = genero;
    musica.anoLancamento = anoLancamento;
    musica.duracao = duracao;
    return res.status(200).json(musica);
});
//não deverá remover a música do array. deverá alterar o campo situacao para: Se a música não existir, retornar: 404
app.delete("/musicas/:id", (req, res) => {
    const id = Number(req.params.id);
    const musica = musicas.find((item) => item.id == id);
    if (!musica) {
        return res.status(404).json({ mensagem: "Musica não encontrada." });
    }
    musica.situacao = "Inativa";
    return res.status(200).json({
        mensagem: "Musica inativada com sucesso.",
        musica
    });
});
//# sourceMappingURL=index.js.map