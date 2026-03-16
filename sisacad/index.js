// SISAcad - Sistema Acadêmico (Node.js)

const express = require('express');
const app = express();
app.use(express.json());

const alunos = [
    { id: 1, nome: "João Silva", curso: "Sistemas de Informação", ativo: true },
    { id: 2, nome: "Maria Oliveira", curso: "Engenharia de Software", ativo: false }
];

app.get('/alunos/:id', (req, res) => {
    const aluno = alunos.find(a => a.id == req.params.id);
    if (!aluno) return res.status(404).json({ erro: "Aluno não encontrado" });
    res.json(aluno);
});

app.listen(3001, () => console.log("SISAcad rodando na porta 3001"));
