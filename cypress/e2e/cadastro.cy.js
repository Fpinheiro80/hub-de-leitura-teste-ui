///<reference types="cypress"/>
import  {  faker  }  from  '@faker-js/faker' ;
import cadastroPage from '../support/pages/cadastro-page';


describe('Funcionalidade: Cadastro no hub de leitura', () => {
    
    beforeEach(() => {
       cadastroPage.visitarPaginaCadastro()
       
    });

    afterEach(() => {
       cy.screenshot()
    });

it('Deve fazer cadastro com sucesso, usando função JS', () => {
    let email = `Fabio8${Date.now()}@teste.com` 

    cy.get('#name').type('Fabio pinheiro')
    cy.get('#email').type (email)
    cy.get('#phone').type('83988324888')
    cy.get('#password').type('FP8000*')
    cy.get('#confirm-password').type('FP8000*')
    cy.get('#terms-agreement').check()
    cy.get('#register-btn').click()
    cy.url().should('include','dashboard')

});

it('Deve fazer cadastro com sucesso, usando faker', () => {
    let nome = faker.person.fullName()
    let email = faker.internet.email() 

    cy.get('#name').type(nome)
    cy.get('#email').type (email)
    cy.get('#phone').type('83988324888')
    cy.get('#password').type('FP8000*')
    cy.get('#confirm-password').type('FP8000*')
    cy.get('#terms-agreement').check()
    cy.get('#register-btn').click()
    cy.url().should('include','dashboard')
    cy.get('#user-name').should('contain', nome)

});

it('Deve preencher cadastro com sucesso - usando comando customizado', () => {
   let email = `Fabio8${Date.now()}@teste.com` 

    cy.preencherCadastro(
        'Fabio Pinheiro',
        email,
        '454564564454',
        'Teste@123',
        'Teste@123'

    )
     cy.url().should('include','dashboard')
});

it('Deve fazer cadastro com sucesso - Usandp Page Objects ', () => {
    let email = `Fabio8${Date.now()}@teste.com` 

    cadastroPage.preencherCadastro('Fabio Pinheiro', email, '83988678928','fluminense88','fluminense88')
    cy.url().should('include','dashboard')
});


it('Deve validar mensagem ao tentar cadastrar sem preencher o nome', () => {
    cadastroPage.preencherCadastro('','fabio@teste.com', '1645645151', 'senha123','senha123')
    cy.get(':nth-child(1) > .invalid-feedback').should('contain', 'Nome deve ter pelo menos 2 caracteres')
});

});
