# Desafio Cypress - Laura Lobo

Projeto de automação de testes utilizando **Cypress**, **Cucumber/Gherkin** e **Faker** para validação de fluxos no site [Automation Exercise](https://www.automationexercise.com/).

## Objetivo do projeto

Automatizar cenários de cadastro de usuário e validação de produto no carrinho, contemplando testes de **UI** e **API**.

## Tecnologias utilizadas

- Node.js
- Cypress
- Cypress Cucumber Preprocessor
- Faker.js
- JavaScript
- Gherkin

## Pré-requisitos

Antes de executar o projeto, é necessário ter instalado na máquina:

- Node.js
- Um navegador compatível com Cypress, como Chrome, Edge ou Electron


## Instalação do projeto

Após baixar ou clonar o projeto, acesse a pasta raiz pelo terminal:

```bash
cd desafio_cypress_laura_lobo
```

Instale as dependências do projeto:

```bash
npm install
```

As principais dependências utilizadas estão declaradas no arquivo `package.json`:

```json
"devDependencies": {
  "@faker-js/faker": "^8.4.1",
  "cypress": "^15.14.2",
  "cypress-cucumber-preprocessor": "^4.3.1"
}
```

## Estrutura do projeto

```bash
desafio_cypress_laura_lobo/
├── cypress/
│   ├── e2e/
│   │   └── features/
│   │       ├── api/
│   │       │   └── CreateAccountAPI.feature
│   │       └── ui/
│   │           └── CadastroECompraProduto.feature
│   ├── fixtures/
│   └── support/
│       ├── data/
│       │   └── generators/
│       │       └── CadastroUsuario.js
│       ├── pages/
│       │   ├── api/
│       │   └── ui/
│       └── step_definitions/
│           ├── api/
│           └── ui/
├── cypress.config.js
├── cypress.env.json
├── package.json
└── README.md
```

## Cenários automatizados

### API

Arquivo:

```bash
cypress/e2e/features/api/CreateAccountAPI.feature
```

Cenário coberto:

- Cadastrar usuário pela API `Create/Register User Account`
- Validar response code `201`
- Validar mensagem de sucesso `User created!`
- Validar estrutura da resposta

### UI

Arquivo:

```bash
cypress/e2e/features/ui/CadastroECompraProduto.feature
```

Cenários cobertos:

- Cadastrar usuário pela interface e validar produto no carrinho
- Cadastrar usuário pela API, realizar login pela interface e validar produto no carrinho

## Execução dos testes

### Abrir o Cypress em modo interativo

Execute:

```bash
npx cypress open
```

Depois, selecione a opção **E2E Testing**, escolha o navegador e execute a feature desejada pela interface do Cypress.

### Executar todos os testes em modo headless

Execute:

```bash
npx cypress run
```

Esse comando executa todos os arquivos `.feature` encontrados dentro de:

```bash
cypress/e2e/**/*.feature
```

### Executar apenas os testes de API

Execute:

```bash
npx cypress run --spec "cypress/e2e/features/api/CreateAccountAPI.feature"
```

### Executar apenas os testes de UI

Execute:

```bash
npx cypress run --spec "cypress/e2e/features/ui/CadastroECompraProduto.feature"
```

## Evidências de execução

O projeto está configurado para gerar vídeos da execução.

Os vídeos são salvos em:

```bash
cypress/videos
```

Em caso de falha, o Cypress também gera screenshots automaticamente.

Os screenshots são salvos em:

```bash
cypress/screenshots
```