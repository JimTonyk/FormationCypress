describe('Enquête : diagnostiquer trois échecs', () => {

beforeEach(() => {
cy.visit('/signin')
})

it('Enquête A', () => {
cy.get('[data-test="signin-username"]')
.should('be.visible')
})

it('Enquête B', () => {
cy.get('[data-test="signin-username"]')
.find('input')
.type('Sherlock')
.should('have.value', 'Sherlock')
.log('User saisi')
})

it('Enquête C', () => {
cy.fixture('utilisateur-inexistant.json')
.then((data) => {
cy.get('[data-test="signin-username"]')
.type(data.user[1].username)
})
})

})