# Oficina de Automatizados com Cypress para Fábrica de Software

## 📖 Sobre o Projeto

Este repositório contém o código-fonte desenvolvido durante a oficina de **"Testes automatizados com cypress"**. O objetivo é servir como um material de referência prático sobre os conceitos de testes automatizados de ponta a ponta (E2E) utilizando o framework Cypress.

A aplicação utilizada para os testes foi a [**Sauce Labs Swag Labs**](https://www.saucedemo.com/), um ambiente de demonstração para e-commerce.

-----

## 🧪 Cenários de Teste Implementados

Os testes foram estruturados seguindo o padrão **AAA (Arrange, Act, Assert)** e cobre o seguinte fluxo de usuário:

  * **Autenticação:**
      * ✅ Login com credenciais válidas.

-----

## 🛠️ Tecnologias Utilizadas

  * **[Cypress](https://www.cypress.io/):** Framework principal para a automação dos testes E2E.
  * **[Node.js](https://nodejs.org/):** Ambiente de execução para o Cypress e gerenciamento de pacotes.
  * **JavaScript:** Linguagem utilizada para a escrita dos scripts de teste.

-----

## 📋 Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina:

  * [Node.js](https://nodejs.org/en/) (versão 20 ou superior)
  * [Git](https://git-scm.com/) (para clonar o repositório)

-----

## 🚀 Como Executar os Testes

Siga os passos abaixo para rodar os testes em seu ambiente local.

1.  **Clone o repositório:**

    ```bash
    git clone https://github.com/phplemos/oficina_cypress.git
    ```

2.  **Acesse a pasta do projeto:**

    ```bash
    cd oficina_cypress
    ```

3.  **Instale as dependências:**

    ```bash
    npm install
    ```

4.  **Execute os testes:**

    Você pode executar os testes de duas formas:

      * **Modo Interativo (Recomendado para desenvolvimento):**
        Abre a interface do Cypress, permitindo que você veja o teste rodando em tempo real e utilize as ferramentas de depuração.

        ```bash
        npx cypress open
        ```

      * **Modo Headless (Recomendado para CI/CD):**
        Executa todos os testes em segundo plano, sem abrir o navegador, e exibe os resultados no terminal. Ideal para integração contínua.

        ```bash
        npx cypress run
        ```

-----

## 📁 Estrutura do Projeto

```
/
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.js         # Testes relacionados à autenticação
│   ├── fixtures/
│   │   ├── usuario.json         # Dados para utilizar nos testes
│   └── support/
├── node_modules/
├── cypress.config.js           # Arquivo de configuração do Cypress
├── package.json                # Dependências e scripts do projeto
└── README.md                   # Este arquivo :)
```

-----

## 👨‍🏫 Instrutor da Oficina

Desenvolvido por: **Pedro Henrique Pinheiro**

  * **LinkedIn:** `https://linkedin.com/in/phplemos`
