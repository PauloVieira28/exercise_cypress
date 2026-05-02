/// <reference types="cypress" />

describe('testes para home', () => {

    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })    
    it('remove contact', () => {

        cy.get('.sc-iAEyYk.jtXTMB').find('.sc-beqWaB.eQdhbg.contato').find('.sc-gueYoa.jWEbWB').find('.delete').first().click()

        cy.on('window:alert', (conteudo) => {
            expect(conteudo).contain('contact removed successfully')
        })

        cy.screenshot('successfully removed')


    })
})