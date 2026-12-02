describe("Authentification", () => {
    beforeEach(() => {
        cy.visit('/signin')
    })

    const user = {
        login: 'Heath93',
        password: 's3cret'
    }

    it('Test de connexion avec un user valide', () => {
        cy.getBySel('signin-username')
            .find('input')
            .type(user.login)
            .should('have.value', user.login)

        cy.getBySel('signin-password')
            .find('input')
            .type(user.password)
            .should('have.value', user.password)

        cy.getBySel('signin-submit')
            .click()

        cy.getBySel('signin-error')
            .should('not.exist')

        cy.url()
            .should('not.include', '/signin')

        cy.getBySel('nav-transaction-tabs')
            .should('exist')


    })

    it('Test de connexion avec de mauvais credentials', () => {
        cy.login(user.login, 'secret')

        cy.get('[data-test="signin-submit"]')
            .click()

        cy.get('[data-test="signin-error"]')
            .should('exist')


    })
});
