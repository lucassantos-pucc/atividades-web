import express, {Request, Response} from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors()); //para o servidor aceitar as requisições do frontend


type CursoAluno = "Engenharia de software" | "Sistema de informação";

type SituacaoAluno = "Ativo" | "Trancado" | "Formado" | "Inativo"; 

interface Aluno {
    ra: number;
    nome: string;
    email: string;
    curso: CursoAluno;
    semestre: number;
    situacao: SituacaoAluno;
}

let alunos:Aluno[] = [
    {
    ra : 67,
    nome: "Exemplison",
    email: "sla@gmail.com",
    curso: "Engenharia de software",
    semestre: 1,
    situacao: "Ativo"
    },
    {
    ra : 69,
    nome: "Exemplison Segundo",
    email: "sla2@gmail.com",
    curso: "Sistema de informação",
    semestre: 2,
    situacao: "Trancado"
    }
]

app.listen(PORT, () => {
    console.log(`servidor ativo na porta ${PORT}`);

});

app.get("/", (req: Request, res: Response) => {
    res.send("HELLO WORLD OwO");
});

//existem 4 importantes

//GET

// -> visualizar(é o select dos BD)


app.get("/alunos", (req: Request, res:Response) => {
    return res.status(200).json(alunos);
});

app.get("/alunos/:ra", (req: Request, res:Response) =>{
    const ra = Number (req.params.ra);
    const aluno = alunos.find((paulo) => paulo.ra === ra);

    if(!aluno) {
        return res.status(404).json({mensagem:"Aluno não encontrado"});
    }
    return res.status(200).json(aluno);
});

//POST

// -> criar(é o insert into dos BD)


app.post("/alunos", (req:Request, res:Response) => {
    const {ra, nome, email, curso, semestre, situacao} = req.body;

    //validtions
    if(!ra || !nome || !email || !curso || !semestre ||!situacao){
        return res.status(404).json({mensagem:"Campos obrigatorios"});
    }

     const novoAluno :Aluno = {ra, nome, email, curso, semestre, situacao : "Ativo"};

     alunos.push(novoAluno);
     return res.status(201).json(novoAluno);
});


//PUT

// -> atualizar(é o uptade dos BD)


app.put("/alunos/:ra", (req:Request, res:Response) => {
    const ra = Number (req.params.ra);
    const aluno = alunos.find((pablo) => pablo.ra === ra);

    if(!aluno) {
        return res.status(404).json({mensagem:"Aluno não encontrado"});
    }

    const { nome, email, curso, semestre, situacao} = req.body;
    //validation

    if(!ra || !nome || !email || !curso || !semestre ||!situacao){
        return res.status(404).json({mensagem:"Campos obrigatorios"});
    }

    aluno.nome = nome;
    aluno.email = email;
    aluno.curso = curso;
    aluno.semestre = semestre;
    aluno.situacao = situacao;

    return res.status(200).json(aluno);
});

//DELETE

// -> deleta(é o delete dos BD)
app.delete("/alunos/:ra", (req:Request, res:Response) => {
    const ra = Number (req.params.ra);
    const aluno = alunos.find((paola) => paola.ra === ra);
    
    if(!aluno) {
        return res.status(404).json({mensagem:"Aluno não encontrado"});
    }

    aluno.situacao = "Inativo";

    return  res.status(200).json({mensagem:"usuario inativado com sucesso", aluno});
});

