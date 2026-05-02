/// <reference types="cypress" />

describe('testes para home', () => {

    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })    
    it('should include a new contact.', () => {

        cy.get('.sc-iAEyYk.jtXTMB').find('.sc-gLDzan.ckeKmo').first().click()
        cy.get('input[placeholder="Nome"]').type('Paulo Cesar')
        cy.get('input[placeholder="E-mail"]').type('paulo_vieira22@hotmail.com')
        cy.get('input[placeholder="Telefone"]').type('48984095744')
        cy.get('.adicionar').click()

        cy.on('window:alert', (conteudo) => {
            expect(conteudo).contain('contact added successfully')
        })

        cy.screenshot('added successfully')


    })
})