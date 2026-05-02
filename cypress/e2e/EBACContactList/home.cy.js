/// <reference types="cypress" />

describe('testes para home', () => {

    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })    

    it('Deve renderizar três contatos', () => {
        cy.get('.sc-iAEyYk.jtXTMB').find('.sc-beqWaB.eQdhbg').should('have.length', 3)
    })
})