#### Countries UI Frontend and API Validation
This repository contains a UI and an API test to validate:
1) The Countries API, a publicly available GraphQL API (https://github.com/trevorblades/countries)
2) A data explorer I spun up to visualize the data on my personal Github Pages site: https://lukemichaeleisenberg.github.io/projects/countries/index.html

#### Requirements
node v25.8.1

npm 11.11.0

#### Setup

`cd` into the repository and then

`npm install`

#### Run

To run in the Cypress UI

`npm run cy:open`

To run headlessly

`npm run cy:run`

#### Tests

There are two tests, api.cy.js and ui.cy.js.

ui.cy.js - tests an individual country's details display page works and displays the expected data. To maintain separation of concerns, we are mocking the response we get from the backend. Note that depending on the use case for the test we may want to pull data from the actual API.

api.cy.js - tests that we get the expected fields and output from the backend for the GraphQL query that we use on the frontend page.
