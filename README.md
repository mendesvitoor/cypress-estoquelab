# Cypress EstoqueLab

Automação de testes End-to-End (E2E) para a plataforma **EstoqueLab**, desenvolvida com Cypress e cenários BDD em Gherkin.

O projeto aplica práticas de automação de testes funcionais com foco em cenários legíveis, organização por fluxo de negócio, reutilização de steps e validação dos resultados pela interface.

---

## Sobre o projeto

O EstoqueLab é uma aplicação web usada como ambiente de estudo para praticar qualidade de software e automação de testes.

A automação está sendo construída de forma incremental. A primeira cobertura implementada contempla o fluxo de autenticação, com cenários positivos, negativos e validações obrigatórias.

**Aplicação:** https://estoquelab.netlify.app/

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| [Cypress](https://www.cypress.io/) | Execução e automação de testes E2E |
| [Gherkin](https://cucumber.io/docs/gherkin/) | Descrição dos cenários BDD em linguagem legível |
| [Cucumber Preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor) | Integração comunitária de arquivos `.feature` com Cypress |
| [esbuild](https://esbuild.github.io/) | Pré-processamento rápido das features e definições de steps |
| [JavaScript](https://developer.mozilla.org/docs/Web/JavaScript) | Linguagem das configurações e steps |
| [Node.js](https://nodejs.org/) | Ambiente de execução |
| [npm](https://www.npmjs.com/) | Gerenciamento de dependências e scripts |
| [Git](https://git-scm.com/) | Controle de versão |
| [GitHub](https://github.com/) | Hospedagem do código-fonte |

## Estrutura do projeto

Os arquivos de feature e seus step definitions ficam próximos. Isso facilita localizar a implementação de cada fluxo e mantém os steps específicos da feature fora de um arquivo global grande.

```text
cypress-estoquelab/
│
├── cypress/
│   ├── e2e/
│   │   ├── login.feature
│   │   └── login.js
│   └── support/
│       └── e2e.js
│
├── .github/
│   └── workflows/
│       └── cypress.yml
├── .cypress-cucumber-preprocessorrc.json
├── .env.example
├── .gitignore
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

**Responsabilidade dos principais arquivos e diretórios:**

- `cypress/e2e/`: contém os cenários Gherkin e os step definitions correspondentes.
- `cypress/support/e2e.js`: ponto de entrada para configurações compartilhadas carregadas pelo Cypress.
- `.cypress-cucumber-preprocessorrc.json`: define onde o preprocessor procura os step definitions e onde gera mensagens Cucumber.
- `cypress.config.js`: configura o E2E, a URL base e a integração entre Cypress, Cucumber e esbuild.
- `package.json` e `package-lock.json`: definem os comandos e as versões reproduzíveis das dependências.

À medida que novas áreas forem automatizadas, a estrutura pode ser organizada por fluxo, por exemplo `cypress/e2e/auth/` e `cypress/e2e/produtos/`. Steps compartilhados devem ir para `cypress/support/step_definitions/` quando forem realmente usados por mais de uma feature.

## Arquitetura e decisões técnicas

### BDD com Gherkin

Os arquivos `.feature` registram exemplos do comportamento esperado. O preprocessor associa cada passo a uma implementação JavaScript que interage com a aplicação e verifica o resultado.

A integração usa `@badeball/cypress-cucumber-preprocessor`, mantido pela comunidade, junto ao preprocessor esbuild. O Cypress não mantém suporte oficial ao Cucumber; essa integração foi escolhida porque o projeto já possui cenários escritos em Gherkin.

### Organização dos step definitions

Os steps da feature de login ficam em `cypress/e2e/login.js`, ao lado de `login.feature`. O arquivo centraliza os seletores do formulário e contém as ações e verificações usadas pelos nove cenários atuais.

Quando novos fluxos forem adicionados, cada feature deve ter seus próprios steps próximos. Steps globais devem conter somente comportamentos realmente compartilhados, para evitar ambiguidades e dependências entre áreas.

### Estratégia de seletores

A automação de login usa os IDs estáveis disponibilizados pela aplicação, como `#inpUsuarioLogin`, `#inpSenhaLogin`, `#btnEntrar` e `#btnMenuUsuario`.

Se os elementos de teste da aplicação puderem ser alterados, atributos dedicados como `data-cy` reduzem o acoplamento com a estrutura interna da página. Evite seletores baseados em classes de estilo ou na posição visual dos elementos.

### Separação entre ações e validações

Os steps traduzem os passos do Gherkin em comandos Cypress e assertions. As assertions usam `.should()` para que o Cypress tente novamente a consulta enquanto aguarda o estado esperado, sem depender de pausas fixas.

Os cenários começam na própria tela de login e não dependem de outro cenário ter sido executado antes. Essa independência deve ser preservada à medida que a suíte crescer.

### Dados de acesso

A aplicação exibe `admin / 123456` como credenciais públicas de demonstração, e os cenários atuais usam esses dados de teste. Não reutilize esse padrão para contas reais: credenciais privadas devem vir de secrets do ambiente de execução e ser lidas com `cy.env()` no Cypress 16, sem serem adicionadas aos arquivos versionados.

## Cenários automatizados

### Autenticação

A primeira feature cobre nove cenários do fluxo de login.

| ID | Cenário | Validação |
|---|---|---|
| LOGIN-001 | Exibir a tela de login | Título, campos de usuário e senha, botão de entrada |
| LOGIN-002 | Login com credenciais válidas | Acesso à aplicação e exibição do usuário conectado |
| LOGIN-003 | Login com credenciais inválidas | Mensagem de credenciais inválidas |
| LOGIN-004 | Login mantendo o usuário conectado | Checkbox selecionado e acesso à aplicação |
| LOGIN-005 | Login sem usuário e senha | Validação obrigatória nos dois campos |
| LOGIN-006 | Login sem usuário | Validação obrigatória no campo de usuário |
| LOGIN-007 | Login sem senha | Validação obrigatória no campo de senha |
| LOGIN-008 | Login com senha incorreta | Mensagem de credenciais inválidas |
| LOGIN-009 | Login com usuário inexistente | Mensagem de credenciais inválidas |

### Estratégia de validação

Os cenários usam assertions do Cypress, por exemplo:

- `.should("be.visible")`: verifica a visibilidade de um elemento.
- `.should("have.text", valor)`: compara o texto do elemento.
- `.should("be.checked")`: verifica se uma opção está marcada.
- `validity.valueMissing`: verifica a validação HTML de campo obrigatório.

As consultas e assertions retryable do Cypress aguardam o estado esperado dentro do timeout configurado, evitando `cy.wait()` com intervalos fixos.

## Configuração do Cypress

As configurações ficam centralizadas em `cypress.config.js`:

- **Base URL:** `https://estoquelab.netlify.app/`, com suporte a sobrescrita por `CYPRESS_BASE_URL`.
- **Tipo de teste:** E2E.
- **Specs:** arquivos `.feature` em `cypress/e2e/`.
- **Preprocessor:** Cucumber com esbuild registrado em `setupNodeEvents`.
- **Mensagens Cucumber:** saída configurada em `cypress/reports/cucumber-messages.ndjson`.

O arquivo `.env.example` serve como referência da variável `CYPRESS_BASE_URL`. O Cypress não carrega um arquivo `.env` automaticamente; para usar outra URL, defina a variável no ambiente do processo ou da CI.

PowerShell:

```powershell
$env:CYPRESS_BASE_URL = "https://seu-ambiente.example"
npm run cy:run
```

Bash:

```bash
CYPRESS_BASE_URL=https://seu-ambiente.example npm run cy:run
```

## Como executar o projeto

### Pré-requisitos

- Node.js 22, 24 ou 26 ou superior.
- npm 10.1 ou superior.
- Chrome instalado para executar o script `cy:run:chrome`.

### Instalação

Clone o repositório:

```bash
git clone https://github.com/mendesvitoor/cypress-estoquelab.git
```

Acesse o diretório:

```bash
cd cypress-estoquelab
```

Instale as versões travadas no lockfile:

```bash
npm ci
```

### Executando os testes

Abrir o Cypress com a interface interativa:

```bash
npm run cy:open
```

Executar todos os cenários em modo headless:

```bash
npm run cy:run
```

Executar todos os cenários no Chrome:

```bash
npm run cy:run:chrome
```

Executar apenas a feature de login:

```bash
npx cypress run --e2e --spec "cypress/e2e/login.feature"
```

## Relatórios e análise de falhas

O modo `cy:run` apresenta o resultado dos cenários no terminal. O Cypress captura screenshots de falhas durante execuções headless; os artefatos são gravados em `cypress/screenshots/` e não são versionados.

O preprocessor também está configurado para produzir mensagens Cucumber em `cypress/reports/cucumber-messages.ndjson`. Um relatório HTML ainda não está configurado.

## Integração contínua (CI)

O workflow `.github/workflows/cypress.yml` executa os cenários E2E em cada `push` e `pull_request`, além de permitir execução manual pela aba **Actions**. A pipeline usa Node.js 22.18, instala as versões do `package-lock.json` com `npm ci` e executa `npm run cy:run` contra a aplicação pública EstoqueLab.

Screenshots e mensagens Cucumber são publicados como artefatos da execução e ficam disponíveis por 14 dias. O workflow usa permissões de leitura para o conteúdo do repositório e não exige secrets.

## Próximos passos

O projeto está em desenvolvimento e pode evoluir por etapas:

- [x] Configurar Cypress E2E com Cucumber e esbuild.
- [x] Automatizar os nove cenários de login recebidos.
- [x] Centralizar a URL base da aplicação e permitir sobrescrita por ambiente.
- [ ] Organizar as próximas features por área funcional.
- [x] Adicionar workflow de execução no GitHub Actions.
- [ ] Publicar relatórios HTML como artefatos da CI.
- [ ] Ampliar a cobertura para produtos, movimentações e demais fluxos.
- [ ] Evoluir a estratégia de dados e seletores conforme a aplicação permitir.

---

## Objetivo de aprendizado

Este projeto faz parte da evolução prática em automação de testes de software, com foco em qualidade, cenários BDD, organização dos steps e manutenção de uma suíte E2E confiável.

A proposta é construir uma automação legível e sustentável, capaz de receber novos fluxos sem duplicar interações ou acoplar cenários entre si.
