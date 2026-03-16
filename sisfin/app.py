# SISFin - Sistema Financeiro (Python/Flask)

from flask import Flask, jsonify
import requests

appFin = Flask(__name__)

@appFin.route('/verificar-pagamento/<int:id>', methods=['GET'])
def verificar_pagamento(id):
    try:
        resposta = requests.get(f'http://localhost:3001/alunos/{id}')
        aluno = resposta.json()
        if not aluno.get("ativo", False):
            return jsonify({"mensagem": "Aluno inativo, pagamento não permitido"})
        return jsonify({"mensagem": "Pagamento liberado"})
    except:
        return jsonify({"erro": "Erro ao verificar aluno"}), 500

if __name__ == '__main__':
    appFin.run(port=3002)
