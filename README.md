# Cypress EstoqueLab

Este é um projeto de automação E2E que estou desenvolvendo para praticar testes de ponta a ponta com **Cypress** e cenários **BDD em Gherkin**.

## Objetivo

Quero validar os principais comportamentos do EstoqueLab por meio de cenários fáceis de entender e manter. Os exemplos em Gherkin descrevem o que a pessoa usuária espera, e os steps em JavaScript executam as ações e verificações no Cypress.

A automação está sendo construída aos poucos. Por enquanto, a cobertura implementada é do fluxo de login; produtos e movimentações ainda não fazem parte da suíte.

Aplicação usada nos testes: [EstoqueLab](https://estoquelab.netlify.app/)

## O que está coberto

Os nove cenários atuais verificam:

- A tela de login e a presença do título, dos campos e do botão de entrada.
- Login com credenciais válidas e exibição do usuário autenticado.
- Login com a opção “manter conectado” selecionada.
- Rejeição de credenciais inválidas, de uma senha incorreta e de um usuário inexistente.
- Validação de preenchimento obrigatório quando os dois campos estão vazios, quando falta o usuário ou quando falta a senha.

## Como rodar localmente

Você precisa do **Node.js 22.18 ou superior** e do **npm 10.1 ou superior**. Para rodar os testes no Chrome, também precisa ter o Chrome instalado.

Clone o repositório e entre na pasta:

```bash
git clone https://github.com/mendesvitoor/cypress-estoquelab.git
cd cypress-estoquelab
```

Instale as dependências nas versões travadas pelo projeto:

```bash
npm ci
```

Abra o Cypress para executar os cenários pela interface:

```bash
npm run cy:open
```

Ou execute a suíte em modo headless:

```bash
npm run cy:run
```

Para executar no Chrome:

```bash
npm run cy:run:chrome
```

Para rodar somente a feature de login:

```bash
npx cypress run --e2e --spec "cypress/e2e/login.feature"
```

A URL padrão é `https://estoquelab.netlify.app/`. Para apontar os testes para outro ambiente, defina `CYPRESS_BASE_URL` antes de executar o Cypress.

PowerShell:

```powershell
$env:CYPRESS_BASE_URL = "https://seu-ambiente.example"
npm run cy:run
```

Bash:

```bash
CYPRESS_BASE_URL=https://seu-ambiente.example npm run cy:run
```

Os cenários usam a conta pública de demonstração `admin / 123456` disponibilizada pela aplicação. Não use credenciais reais ou privadas nos arquivos do projeto.

## Organização

- `cypress/e2e/login.feature`: cenários BDD do fluxo de autenticação.
- `cypress/e2e/login.js`: implementação Cypress dos steps da feature.
- `cypress.config.js`: configuração E2E e integração com Cucumber e esbuild.
- `package.json`: comandos para abrir o Cypress e executar os testes.

À medida que a cobertura crescer, vou organizar as features por área funcional e adicionar novos fluxos a partir dos BDDs definidos para o EstoqueLab.

## Desafios encontrados

Um dos desafios foi fazer os cenários Gherkin funcionarem dentro do Cypress. Como ele não executa arquivos `.feature` nativamente, configurei o preprocessor do Cucumber com esbuild e associei os passos às implementações em JavaScript.
