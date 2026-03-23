describe('Individual Country Details View', () => {
  const url =
    'https://lukemichaeleisenberg.github.io/projects/countries/index.html'

  const mockListResponse = {
    data: {
      countries: [
        {
          code: 'US',
          name: 'United States',
          emoji: '🇺🇸',
          continent: { name: 'North America' }
        },
        {
          code: 'CA',
          name: 'Canada',
          emoji: '🇨🇦',
          continent: { name: 'North America' }
        },
        {
          code: 'MX',
          name: 'Mexico',
          emoji: '🇲🇽',
          continent: { name: 'North America' }
        }
      ]
    }
  }

  const mockDetailResponse = {
    data: {
      country: {
        code: 'US',
        name: 'United States',
        native: 'United States',
        emoji: '🇺🇸',
        capital: 'Washington D.C.',
        phone: '1',
        currency: 'USD',
        languages: [{ name: 'English', native: 'English' }],
        continent: { name: 'North America' },
        states: [
          { name: 'California' },
          { name: 'Texas' },
          { name: 'Florida' }
        ],
        awsRegion: 'us-east-1'
      }
    }
  }

  beforeEach(() => {
    cy.intercept('POST', 'https://countries.trevorblades.com/graphql', req => {
      if (req.body.query.includes('ListCountries')) {
        req.reply(mockListResponse)
      } else if (req.body.query.includes('CountryDetail')) {
        req.reply(mockDetailResponse)
      }
    }).as('graphql')

    cy.visit(url)
    cy.get('[data-cy="country-item"]').should('have.length', 3)
  })

  it('displays detailed information about a selected country', () => {
    cy.get('[data-cy="country-item"][data-code="US"]').click()

    cy.get('[data-cy="detail-content"]').should('exist')

    cy.get('[data-cy="detail-hero"]').within(() => {
      cy.get('[data-cy="detail-emoji"]').should('contain', '🇺🇸')
      cy.get('[data-cy="detail-country-name"]').should(
        'contain',
        'United States'
      )
      cy.get('[data-cy="code-badge"]').should('contain', 'US')
    })

    cy.get('[data-cy="detail-continent"]').within(() => {
      cy.get('[data-cy="card-label"]').should('contain', 'continent')
      cy.get('[data-cy="card-value"]').should('contain', 'North America')
    })

    cy.get('[data-cy="detail-capital"]').within(() => {
      cy.get('[data-cy="card-label"]').should('contain', 'capital')
      cy.get('[data-cy="card-value"]').should('contain', 'Washington D.C.')
    })

    cy.get('[data-cy="detail-phone-code"]').within(() => {
      cy.get('[data-cy="card-label"]').should('contain', 'phone code')
      cy.get('[data-cy="card-value"]').should('contain', '+1')
    })

    cy.get('[data-cy="detail-currency"]').within(() => {
      cy.get('[data-cy="card-label"]').should('contain', 'currency')
      cy.get('[data-cy="card-value"]').should('contain', 'USD')
    })

    cy.get('[data-cy="detail-languages"]').within(() => {
      cy.get('[data-cy="card-label"]').should('contain', 'languages')
      cy.get('[data-cy="tag"]').should('contain', 'English')
    })

    cy.get('[data-cy="detail-states"]').within(() => {
      cy.get('[data-cy="card-label"]').should('contain', 'states')
      cy.get('[data-cy="tag"]')
        .should('have.length', 3)
        .first()
        .should('contain', 'California')
    })

    cy.get('[data-cy="detail-aws-region"]').within(() => {
      cy.get('[data-cy="card-label"]').should('contain', 'aws region')
      cy.get('[data-cy="card-value"]').should('contain', 'us-east-1')
    })

    cy.get('[data-cy="country-item"][data-code="US"]').should(
      'have.class',
      'active'
    )
  })
})
