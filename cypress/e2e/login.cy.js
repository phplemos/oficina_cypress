describe("Contexto de login", () => {
  let dadosLogin;

  before(() => {
    cy.fixture("usuario").then((dados) => {
      dadosLogin = dados;
    })
  })

  it("Teste de login com sucesso", () => {
    // Arrange
      cy.visit("https://www.saucedemo.com/")
    // Act
    cy.get('[data-test="username"]').type(dadosLogin.username)
    cy.get('[data-test="password"]').type(dadosLogin.password)
    cy.get('[data-test="login-button"]').click()
    // Assert
    cy.url().should("include","/inventory.html")
  })
})