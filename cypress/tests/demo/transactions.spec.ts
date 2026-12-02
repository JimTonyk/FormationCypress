describe("Transactions", () => {
    
    const tester = {
        login: 'Heath93',
        password: 's3cret'
    }
    
    beforeEach(() => {
        cy.visit('/signin');
        cy.get('[data-test="signin-username"]')
            .find('input')
            .type(tester.login)
            .should('have.value', tester.login)

        cy.get('[data-test="signin-password"]')
            .find('input')
            .type(tester.password)
            .should('have.value', tester.password)

        cy.get('[data-test="signin-submit"]')
            .click()

        cy.get('[data-test="signin-error"]')
            .should('not.exist')

        cy.url()
            .should('not.include', '/signin')

        cy.get('[data-test="nav-transaction-tabs"]')
            .should('exist')
    })

    it('Vérification du solde de l\'utilisateur', () => {

        cy.readFile('data/database.json').then((db) => {

            const user = db.users.find(
                (u) => u.username === tester.login
            )

            const balance = user.balance

            const balanceUs = (balance / 100).toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
            })

            cy.get('[data-test="sidenav-user-balance"]')
                .should('have.text', balanceUs)
        })
    })
})