import 'cypress-iframe'

describe('Enquête sur les iframes', () => {
    it('interagit avec un formulaire intégré', () => {
        cy.visit('/signin')

        cy.document().then((doc) => {
            const iframe = doc.createElement('iframe')

            iframe.setAttribute('data-test', 'atelier-iframe')
            iframe.title = 'Formulaire de démonstration'

            iframe.srcdoc = `
<html>
<body>
<label for="nom">Votre nom</label>
<input id="nom" type="text" />
</body>
</html>
`

            doc.body.appendChild(iframe)
        })


        cy.frameLoaded('[data-test="atelier-iframe"]')
        cy.iframe('[data-test="atelier-iframe"]')
            .find('#nom')
            .type('Sherlock')
            .should('have.value', 'Sherlock')
    })

})
