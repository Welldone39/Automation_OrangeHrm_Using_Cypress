class DirectoryPage {
  menu() {
    return cy.contains('Directory')
  }

  searchInput() {
    return cy.get("input[placeholder='Type for hints...']")
  }

  searchButton() {
    return cy.contains('Search')
  }

  resetButton() {
    return cy.contains('Reset')
  }

  resultCard() {
    return cy.get('.oxd-sheet')
  }
}

export default new DirectoryPage()
