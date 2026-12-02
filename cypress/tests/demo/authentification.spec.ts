
const tailles = [
    {
        name: 'ecran', width: 1280, height: 800
    },
    {
        name: 'mobPortrait', width: 375, height: 667
    },
    {
        name: 'mobLand', width: 667, height: 375
    }
]

tailles.forEach((taille) => {
    describe("Authentification", () => {
        beforeEach(() => {
            cy.viewport(taille.width, taille.height)
            cy.visit('/signin')
        })

        const user = {
            login: 'Heath93',
            password: 's3cret'
        }

        it('Test de connexion avec un user valide', () => {
            cy.getBySel('signin-username')
                .should('be.visible')
                .find('input')
                .type(user.login)
                .should('have.value', user.login)

            cy.getBySel('signin-password')
                .should('be.visible')
                .find('input')
                .type(user.password)
                .should('have.value', user.password)

            cy.getBySel('signin-submit')
                .should('be.visible')
                .click()

            cy.getBySel('signin-error')
                .should('not.exist')

            cy.url()
                .should('not.include', '/signin')

            cy.getBySel('nav-transaction-tabs')
                .should('be.visible')
                .should('exist')


        })

        it('Test de connexion avec de mauvais credentials', () => {
            cy.getBySel('signin-username')
                .should('be.visible')
                .find('input')
                .type(user.login)
                .should('have.value', user.login)

            cy.getBySel('signin-password')
                .should('be.visible')
                .find('input')
                .type('secret')
                .should('not.have.value', user.password)

            cy.getBySel('signin-submit')
                .should('be.visible')
                .click()

            cy.getBySel('signin-error')
                .should('not.exist')


            cy.get('[data-test="signin-submit"]')
                .click()

            cy.get('[data-test="signin-error"]')
                .should('be.visible')
                .should('exist')


        })

        it('contrôle la page de connexion', () => {
            cy.visit('/signin')
            cy.injectAxe()
            cy.checkA11y()
        })
    })
});
