class loginPage {
    visit() {
    cy.intercept('GET', '**/core/i18n/messages').as('i18n')
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.wait('@i18n')
  }

  // Selector
  usernameInput() {
    return cy.get("input[placeholder='Username']")
  }

  passwordInput() {
    return cy.get("input[placeholder='Password']")
  }

  loginButton() {
    return cy.get("button[type='submit']")
  }

  errorMessage() {
    return cy.get('.oxd-alert-content-text')
  }

  requiredMessage(field) {
    return field
      .parents('.oxd-input-group')
      .find('.oxd-input-group__message')
  }

  // Action
  visit() {
    cy.intercept('GET', '**/core/i18n/messages').as('loadI18n')
    cy.visit('/auth/login')
    cy.wait('@loadI18n')
  }

  login(username, password) {
    if (username) this.usernameInput().type(username)
    if (password) this.passwordInput().type(password)
    this.loginButton().click()
  }

  assertRequired(field) {
    this.requiredMessage(field)
      .should('contain.text', 'Required')
  }

  socialLinkedIn() {
    return cy.get('a[href="https://www.linkedin.com/company/orangehrm/mycompany/"]')
  }

  socialFacebook() {
    return cy.get(
      'a[href="https://www.facebook.com/OrangeHRM/"]'
    )
  }

  socialTwitter() {
    return cy.get(
      'a[href="https://twitter.com/orangehrm?lang=en"]'
    )
    //a[@href='https://twitter.com/orangehrm?lang=en']//*[name()='svg']
  }

  socialYouTube() {
    return cy.get(
      'a[href="https://www.youtube.com/c/OrangeHRMInc"]'
    )
  }

  footerhrm() {
    return cy.get(
        'a[href="http://www.orangehrm.com"]'
        
    )
  }
}

export default new loginPage()
