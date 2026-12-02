import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

const seletores = {
  formularioLogin: "#frmLogin",
  titulo: "#tituloLogin",
  usuario: "#inpUsuarioLogin",
  senha: "#inpSenhaLogin",
  lembrarUsuario: "#chkLembrarUsuario",
  entrar: "#btnEntrar",
  menuUsuario: "#btnMenuUsuario",
};

const credenciaisValidas = {
  usuario: "admin",
  senha: "123456",
};

function abrirTelaDeLogin() {
  cy.visit("/");
  cy.get(seletores.formularioLogin).should("be.visible");
}

function validarCampoObrigatorio(seletor) {
  cy.get(seletor).should(($campo) => {
    expect($campo[0].required).to.equal(true);
    expect($campo[0].validity.valueMissing).to.equal(true);
  });
}

Given("que acesso a plataforma EstoqueLab", abrirTelaDeLogin);
Given("que estou na tela de login", abrirTelaDeLogin);

Then("devo visualizar o título {string}", (titulo) => {
  cy.get(seletores.titulo).should("be.visible").and("have.text", titulo);
});

Then("devo visualizar o campo de usuário", () => {
  cy.get(seletores.usuario).should("be.visible");
});

Then("devo visualizar o campo de senha", () => {
  cy.get(seletores.senha).should("be.visible");
});

Then("devo visualizar o botão de entrar", () => {
  cy.get(seletores.entrar).should("be.visible").and("be.enabled");
});

When("informo o usuário {string}", (usuario) => {
  cy.get(seletores.usuario).clear().type(usuario);
});

When("informo a senha {string}", (senha) => {
  cy.get(seletores.senha).clear().type(senha);
});

When("informo credenciais válidas", () => {
  cy.get(seletores.usuario).clear().type(credenciaisValidas.usuario);
  cy.get(seletores.senha).clear().type(credenciaisValidas.senha);
});

When("informo uma senha válida", () => {
  cy.get(seletores.senha).clear().type(credenciaisValidas.senha);
});

When("informo um usuário válido", () => {
  cy.get(seletores.usuario).clear().type(credenciaisValidas.usuario);
});

When("informo um usuário inválido", () => {
  cy.get(seletores.usuario).clear().type("usuario-invalido");
});

When("informo uma senha inválida", () => {
  cy.get(seletores.senha).clear().type("senha-invalida");
});

When("informo uma senha incorreta", () => {
  cy.get(seletores.senha).clear().type("senha-incorreta");
});

When("informo um usuário inexistente", () => {
  cy.get(seletores.usuario).clear().type("usuario-inexistente");
});

When("informo uma senha", () => {
  cy.get(seletores.senha).clear().type("qualquer-senha");
});

When("seleciono a opção de manter o usuário conectado", () => {
  cy.get(seletores.lembrarUsuario).check();
});

When("clico no botão de entrar", () => {
  cy.get(seletores.entrar).click();
});

When("tento realizar o login sem informar usuário e senha", () => {
  cy.get(seletores.entrar).click();
});

When("tento realizar o login sem informar o usuário", () => {
  cy.get(seletores.entrar).click();
});

When("tento realizar o login sem informar a senha", () => {
  cy.get(seletores.entrar).click();
});

Then("devo acessar a plataforma", () => {
  cy.get("#appEstoque").should("be.visible");
});

Then("devo visualizar o usuário {string}", (usuario) => {
  cy.get(seletores.menuUsuario)
    .should("be.visible")
    .and("contain.text", usuario);
});

Then("a opção de manter o usuário conectado deve estar selecionada", () => {
  cy.get(seletores.lembrarUsuario).should("be.checked");
});

Then("devo visualizar a mensagem {string}", (mensagem) => {
  cy.contains(mensagem).should("be.visible");
});

Then("o campo de usuário deve apresentar validação de preenchimento obrigatório", () => {
  validarCampoObrigatorio(seletores.usuario);
});

Then("o campo de senha deve apresentar validação de preenchimento obrigatório", () => {
  validarCampoObrigatorio(seletores.senha);
});