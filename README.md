# 🏥 Sistema de Agendamento Clínico Full-Stack

Este é um sistema completo de agendamento de consultas médicas, focado na experiência do usuário e na automação de dados de endereço e clima.

## 🚀 Funcionalidades

- **Autenticação Segura:** Login e Registro de usuários utilizando **JWT (JSON Web Token)**.
- **Agendamento Inteligente:** O usuário informa apenas o CEP, e o sistema busca o endereço automaticamente via **API ViaCEP**.
- **Dashboard do Paciente:** Visualização de todos os agendamentos realizados em uma tabela dinâmica.
- **Integração Externa:** Sistema preparado para exibir previsões do tempo para o dia da consulta.
- **Interface Moderna:** Frontend construído com **Vue.js 3** e **Vite** para máxima performance.

## 🛠️ Tecnologias Utilizadas

### Backend:
- **Node.js** & **Express** (Servidor)
- **MongoDB** (Banco de Dados NoSQL)
- **Mongoose** (Modelagem de dados)
- **Bcrypt.js** (Criptografia de senhas)
- **Axios** (Consumo de APIs externas)

### Frontend:
- **Vue.js 3** (Composition API)
- **Vite** (Build tool)
- **Axios** (Comunicação com o Backend)
- **CSS3** (Estilização responsiva)

## 📦 Como instalar e rodar o projeto

### 1. Clonar o repositório
```bash
git clone [https://github.com/SEU_USUARIO/sistema-clinica-fullstack.git](https://github.com/SEU_USUARIO/sistema-clinica-fullstack.git)
cd sistema-clinica-fullstack
