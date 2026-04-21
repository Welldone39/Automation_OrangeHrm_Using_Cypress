class loginPage {
  visit() {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    cy.get('input[name="username"]', { timeout: 10000 })
      .should('be.visible')
  }

  // Selector
  usernameInput() {
    return cy.get('input[name="username"]')
  }

  passwordInput() {
    return cy.get('input[name="password"]')
  }

  loginButton() {
    return cy.get("button[type='submit']")
  }

  errorMessage() {
    return cy.get('.oxd-alert-content-text')
  }

  requiredMessage(){
    return cy.get('.oxd-text.oxd-text--span.oxd-input-field-error-message.oxd-input-group__message')
  }


  // Action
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
  return cy.get('a[href="https://www.facebook.com/OrangeHRM/"]')
  }
   socialTwitter() {
  return cy.get('a[href="https://twitter.com/orangehrm?lang=en"]')
  }
   socialYoutube() {
  return cy.get('a[href="https://www.youtube.com/c/OrangeHRMInc"]')
  }
  footerhrm() {
    return cy.get('a[href="http://www.orangehrm.com"]')
  }

}

export default new loginPage()