describe('Tests sur les API', () => {

    beforeEach(() => {
        cy.task('db:seed')
    })

    const userTest = {
        "login": 'Heath93',
        "password": 's3cret'
    }


    it('Avoir le retour serveur', () => {
        cy.request('GET', 'http://localhost:3001/')
            .then((response) => {
                expect(response.status).to.eq(200)

                expect(response.body).to.include('Cypress Realworld App')
            })

    })

    it('Vérifier une route inexistante', () => {

        cy.request({
            method: 'GET',
            url: 'http://localhost:3001/fausse-route',
            failOnStatusCode: false
        }).its('status').should('eq', 404)

    })

    it('Afficher les transactions', () => {
        cy.intercept('POST', '/login')
            .as('login')

        cy.intercept('GET', '/transactions/public')
            .as('getTransactions')

        


        cy.login(userTest.login, userTest.password)
        cy.wait('@login').then(({ request, response }) => {
            expect(request.body.username)
                .to.eq(userTest.login)

            expect(response?.statusCode)
                .to.eq(200)
        })
    })
})
