import faker from "@faker-js/faker"

describe('Création utilisateur', () => {
    beforeEach(() => {
        cy.visit('/signup')
    })

    const user = {
        firstName: faker.name.firstName(),
        lastName: faker.name.lastName(),
        username: faker.internet.userName(),
        password: faker.internet.password(12)
    }

    it('Création user valide depuis Faker', () => {

        cy.get('[data-test="signup-first-name"]')
            .should('be.visible')
            .find('input')
            .type(user.firstName)
            .should('have.value', user.firstName)

        cy.get('[data-test="signup-last-name"]')
            .should('be.visible')
            .find('input')
            .type(user.lastName)
            .should('have.value', user.lastName)

        cy.get('[data-test="signup-username"]')
            .should('be.visible')
            .find('input')
            .type(user.username)
            .should('have.value', user.username)

        cy.get('[data-test="signup-password"]')
            .should('be.visible')
            .find('input')
            .type(user.password)
            .should('have.value', user.password)

        cy.get('[data-test="signup-confirmPassword"]')
            .should('be.visible')
            .find('input')
            .type(user.password)
            .should('have.value', user.password)

        cy.get('[data-test="signup-submit"]')
            .should('exist')
            .click()

        cy.url()
            .should('include', '/signin')

        // Check en base de données
        cy.readFile('data/database.json').then((db) => {

            const nouvelUser = db.users.find(
                (u) => u.username === user.username
            )

            const login = nouvelUser.username
            const motDePasse = nouvelUser.password

            cy.get('[data-test="signin-username"]')
            .find('input')
            .type(login)
            .should('have.value', user.username)

            cy.get('[data-test="signin-password"]')
            .find('input')
            .type(motDePasse)
            .should('have.value', user.password)

    })
        })

        


it('Création user depuis fixtures', () => {
    cy.fixture('utilisateurs').then((data) => {

        const user = data.user.find(
            (u) => u.id === 'UserValide'
        )

        expect(user, 'Utilisateur présent dans la fixture').to.exist

        cy.get('[data-test="signup-first-name"]')
            .should('be.visible')
            .find('input')
            .type(user.firstName)
            .should('have.value', user.firstName)

        cy.get('[data-test="signup-last-name"]')
            .should('be.visible')
            .find('input')
            .type(user.lastName)
            .should('have.value', user.lastName)

        cy.get('[data-test="signup-username"]')
            .should('be.visible')
            .find('input')
            .type(user.username)
            .should('have.value', user.username)

        cy.get('[data-test="signup-password"]')
            .should('be.visible')
            .find('input')
            .type(user.password)
            .should('have.value', user.password)

        cy.get('[data-test="signup-confirmPassword"]')
            .should('be.visible')
            .find('input')
            .type(user.passwordConfirm)
            .should('have.value', user.passwordConfirm)

        cy.get('[data-test="signup-submit"]')
            .should('exist')
            .and('be.enabled')
    })
})

it('Création user valide', () => {

    cy.get('[data-test="signup-first-name"]')
        .should('be.visible')
        .find('input')
        .type('John')
        .should('have.value', 'John')

    cy.get('[data-test="signup-last-name"]')
        .should('be.visible')
        .find('input')
        .type('Rahm')
        .should('have.value', 'Rahm')

    cy.get('[data-test="signup-username"]')
        .should('be.visible')
        .find('input')
        .type('Rambo')
        .should('have.value', 'Rambo')

    cy.get('[data-test="signup-password"]')
        .should('be.visible')
        .find('input')
        .type('Masters2019')
        .should('have.value', 'Masters2019')

    cy.get('[data-test="signup-confirmPassword"]')
        .should('be.visible')
        .find('input')
        .type('Masters2019')
        .should('have.value', 'Masters2019')

    cy.get('[data-test="signup-submit"]')
        .should('exist')
})

it('Mots de passe non concordants', () => {

    cy.get('[data-test="signup-first-name"]')
        .should('be.visible')
        .find('input')
        .type('John')
        .should('have.value', 'John')

    cy.get('[data-test="signup-last-name"]')
        .should('be.visible')
        .find('input')
        .type('Rahm')
        .should('have.value', 'Rahm')

    cy.get('[data-test="signup-username"]')
        .should('be.visible')
        .find('input')
        .type('Rambo')
        .should('have.value', 'Rambo')

    cy.get('[data-test="signup-password"]')
        .should('be.visible')
        .find('input')
        .type('Masters2019')
        .should('have.value', 'Masters2019')

    cy.get('[data-test="signup-confirmPassword"]')
        .should('be.visible')
        .find('input')
        .type('Masters2023')
        .should('not.have.value', 'Masters2019')

    cy.get('[data-test="signup-submit"]')
        .should('exist')
        .should('be.disabled')
})
})
