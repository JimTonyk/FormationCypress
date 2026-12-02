describe('Authentification', () => {
    it('Tests basiques sur la homepage', () => {
        cy.visit('/signin');
        cy.get('[data-test="signin-username"]')
            .should('be.visible')

        cy.get('[data-test="signin-username"]')
            .find('input')
            .type('formation')
            .should('have.value', 'formation')
            .clear()
            .should('not.have.value')

        cy.get('[data-test="signin-submit"]')
            .should('exist')
    })
})
