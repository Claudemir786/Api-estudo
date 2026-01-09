# API de Estudo – Node.js + Express

Este projeto é uma **API REST desenvolvida para fins de estudo**, com foco em **organização de pastas**, **boas práticas** e **aprendizado de back-end com Node.js**.

O objetivo principal é entender como estruturar uma API do zero, separando responsabilidades e preparando o projeto para crescer de forma organizada.

---

## Tecnologias utilizadas

* Node.js
* Express
* JavaScript (ES Modules)
* JWT (JSON Web Token) para autenticação
* Git / GitHub

---


##  Organização e Responsabilidades

### 🔹 `controller/`

Responsável pela **lógica das requisições**, recebendo dados da rota, processando regras de negócio e retornando respostas.

* `users_controller.js` → operações relacionadas a usuários
* `product_controller.js` → operações relacionadas a produtos

---

### 🔹 `DAO/` (Data Access Object)

Camada responsável pelo **acesso aos dados**.

* `banco.js` → configuração e comunicação com o banco de dados que foi simulado por meio de array

Essa separação evita que regras de negócio fiquem misturadas com consultas ao banco.

---

### 🔹 `middlewares/`

Contém funções intermediárias que são executadas **antes das rotas**.

* `authMiddleware.js` → middleware de autenticação usando JWT

Usado para proteger rotas que exigem usuário autenticado.

---

### 🔹 `routes/`

Define as **rotas da aplicação** e faz a ligação entre rotas e controllers.

* `routes.js` → centraliza todas as rotas da API

---

### 🔹 `utils/`

Funções utilitárias reutilizáveis em várias partes do sistema.

* `token.js` → geração e verificação de tokens JWT

---

### 🔹 `server.js`

Arquivo principal da aplicação.

* Inicializa o servidor
* Carrega as rotas

---

##  Autenticação

A API utiliza **JWT (JSON Web Token)** para autenticação.

* O token é gerado no login
* Enviado no header das requisições protegidas

Exemplo de header:

```
Authorization: Bearer SEU_TOKEN_AQUI
```

---


##  Objetivo do Projeto

Este projeto foi desenvolvido com fins **educacionais**, visando:

* Aprender a estruturar uma API REST
* Entender o fluxo de requisição → middleware → controller → DAO
* Praticar autenticação com JWT
* Criar um projeto organizado para portfólio

---



👨‍💻 Desenvolvido para estudos em **Análise e Desenvolvimento de Sistemas**
