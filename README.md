# Cypress EstoqueLab

Projeto de automação E2E orientado a BDD para o EstoqueLab, usando Cypress e Gherkin com o preprocessor mantido `@badeball/cypress-cucumber-preprocessor`.

## Requisitos

- Node.js 22 ou 24 LTS
- npm 10.1 ou superior

## Configuração

```bash
npm install
```

Copie `.env.example` para `.env` e informe a URL do ambiente em `CYPRESS_BASE_URL`. Também é possível definir a variável diretamente no ambiente.

## Executar

```bash
npm run cy:open
npm run cy:run
npm run cy:run:chrome
```

## Organização dos BDDs

Cada arquivo `.feature` fica em `cypress/e2e`. Coloque as definições de passos junto ao feature correspondente, com o mesmo caminho relativo e extensão `.js` ou `.ts`. Passos compartilhados ficam em `cypress/support/step_definitions`.

```text
cypress/
├── e2e/
│   └── exemplo.feature
└── support/
    ├── e2e.js
    └── step_definitions/
```

Os cenários devem descrever comportamento de negócio em português, usar seletores estáveis da interface e manter dados de teste independentes. Quando você enviar os BDDs e os detalhes de acesso/ambiente do EstoqueLab, organizarei as features, os passos reutilizáveis e os dados necessários.

## Estrutura

- `cypress.config.js`: configuração E2E, base URL e integração com Gherkin/esbuild.
- `.cypress-cucumber-preprocessorrc.json`: localização das definições de passos e saída de mensagens Cucumber.
- `cypress/e2e/`: cenários Gherkin `.feature`.
- `cypress/support/step_definitions/`: passos reutilizáveis entre features.
