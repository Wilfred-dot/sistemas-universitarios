import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export default function PortalEstudante() {
  const [idBusca, setIdBusca] = useState("");
  const [aluno, setAluno] = useState(null);
  const [mensagemFinanceiro, setMensagemFinanceiro] = useState("");
  const [pagina, setPagina] = useState("inicio");

  const buscarAluno = () => {
    fetch(`http://localhost:3001/alunos/${idBusca}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.erro) {
          alert("Estudante não encontrado");
          return;
        }
        setAluno(data);
        setPagina("estudante");
      });
  };

  const verificarPagamento = () => {
    fetch(`http://localhost:3002/verificar-pagamento/${idBusca}`)
      .then((res) => res.json())
      .then((data) => setMensagemFinanceiro(data.mensagem));
  };

  if (pagina === "inicio") {
    return (
      <div className="p-6 flex flex-col items-center gap-6 bg-gray-100 min-h-screen text-gray-900">
        <motion.h1 className="text-4xl font-semibold" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          Bem-Vindo ao Portal do Estudante
        </motion.h1>
        <img src="/university.jpg" alt="Universidade" className="w-[600px] rounded-lg shadow-xl" />
        <p className="text-lg text-center max-w-2xl">
          Acesse seu espaço do estudante para visualizar suas informações acadêmicas e situação financeira.
        </p>
        <div className="flex gap-4 items-center">
          <Input placeholder="Digite seu número de estudante" className="w-72 p-3 rounded-xl border-gray-300" value={idBusca} onChange={(e) => setIdBusca(e.target.value)} />
          <Button className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800" onClick={buscarAluno}>Entrar</Button>
        </div>
      </div>
    );
  }

  if (pagina === "estudante") {
    return (
      <div className="p-6 flex flex-col items-center gap-6 bg-gray-100 min-h-screen text-gray-900">
        <motion.h1 className="text-4xl font-semibold" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          Espaço do Estudante
        </motion.h1>
        <Card className="w-[500px] shadow-xl rounded-2xl bg-white border border-gray-300">
          <CardContent className="p-6">
            <h2 className="text-2xl font-medium">{aluno.nome}</h2>
            <p className="text-gray-600 mt-2">Curso: {aluno.curso}</p>
            <p className="text-gray-600">Ano: {aluno.ano}</p>
          </CardContent>
        </Card>
        <Button className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800" onClick={verificarPagamento}>Verificar Pagamento</Button>
        {mensagemFinanceiro && (
          <motion.div className="mt-4 p-4 bg-gray-200 text-gray-900 rounded-xl shadow-lg w-[500px] text-center" initial={{ scale: 0 }} animate={{ scale: 1 }}>
            {mensagemFinanceiro}
          </motion.div>
        )}
      </div>
    );
  }

  return null;
}
