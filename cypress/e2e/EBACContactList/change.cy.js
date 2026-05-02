/// <reference types="cypress" />

describe('testes para home', () => {

    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })    
    it('change of contact', () => {

        cy.get('.sc-iAEyYk.jtXTMB').find('.sc-beqWaB.eQdhbg.contato').find('.sc-gueYoa.jWEbWB').first().click()
        cy.get('input[placeholder="Nome"]').type('Paulo Cesar')
        cy.get('input[placeholder="E-mail"]').type('paulo_vieira22@hotmail.com')
        cy.get('input[placeholder="Telefone"]').type('48984095744')
        cy.get('.adicionar').click()

        cy.on('window:alert', (conteudo) => {
            expect(conteudo).contain('contact successfully changed')
        })

        cy.screenshot('successfully changed')


    })
})