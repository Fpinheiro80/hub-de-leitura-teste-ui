
describe('Funcionalidade: Contato', () => {

 beforeEach(() => {
  cy.visit('index.html')
 });
 
  it('Deve preencher formulario de contato com sucesso ', () => {

    cy.get('[name="name"]').type ("Fábio Pinheiro")
    cy.get('[name="email"]').type ('Fabio@teste.com')
    cy.get('[name="subject"]').select ("Sugestões")
    cy.get('[name="message"]').type("Mensagem de teste")
    cy.get('#btn-submit').click()
    //Resultado esperado
    cy.contains('Contato enviado com sucesso').should('exist')
  
  })

  it('Deve Validar mensagem de erro ao enviar sem preencher o nome', () => {
    
    cy.get('[name="name"]').clear()
    cy.get('[name="email"]').type ('Fabio@teste.com')
    cy.get('[name="subject"]').select ("Sugestões")
    cy.get('[name="message"]').type("Mensagem de teste")
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should('contain', 'Por favor, preencha o campo Nome')


  });

  it('Deve validar mensagem de erro ao enviar sem preencher email ', () => {

    cy.get('[name="name"]').type('Fábio')
    cy.get('[name="email"]').clear ()
    cy.get('[name="subject"]').select ("Sugestões")
    cy.get('[name="message"]').type("Mensagem de teste")
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should('contain', 'Por favor, preencha o campo E-mail.')

  });

  it('Deve validar mensagem de erro ao enviar sem selecionar o assunto', () => {
   
    cy.get('[name="name"]').type('Fábio')
    cy.get('[name="email"]').type('Fabio@teste.com')
    //cy.get('[name="subject"]').select ("Sugestões")
    cy.get('[name="message"]').type("Mensagem de teste")
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should('contain', 'Por favor, selecione o Assunto')

  });

  it('Deve validar mensagem de erro ao enviar sem preencher a mensagem', () => {

    cy.get('[name="name"]').type('Fábio')
    cy.get('[name="email"]').type('Fabio@teste.com')
    cy.get('[name="subject"]').select ("Sugestões")
    cy.get('[name="message"]').clear()
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should('contain', 'Por favor, escreva sua Mensagem.')

  });





})