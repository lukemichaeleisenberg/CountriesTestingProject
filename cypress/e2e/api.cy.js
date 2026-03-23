describe('CountryDetails Query', () => {
  it('returns expected data for code: "US"', () => {
    const query = `
      query CountryDetails {
        country(code: "US") {
          code
          name
          native
          capital
          emoji
          phone
          currency
          languages {
            name
            native
          }
          continent {
            name
          }
          states {
            name
          }
          awsRegion
        }
      }
    `

    cy.request('POST', 'https://countries.trevorblades.com/graphql', {
      query
    }).then(response => {
      const country = response.body.data.country

      expect(response.status).to.eq(200)
      expect(country).to.deep.include({
        code: 'US',
        name: 'United States',
        native: 'United States',
        capital: 'Washington D.C.',
        emoji: '🇺🇸',
        phone: '1',
        currency: 'USD,USN,USS',
        awsRegion: 'us-east-2'
      })
      expect(country.continent).to.deep.eq({ name: 'North America' })
      expect(country.languages).to.deep.include({
        name: 'English',
        native: 'English'
      })
      expect(country.states).to.have.length(57)
      expect(country.states).to.deep.include({ name: 'California' })
      expect(country.states).to.deep.include({ name: 'District of Columbia' })
      expect(country.states).to.deep.include({ name: 'Puerto Rico' })
    })
  })
})
