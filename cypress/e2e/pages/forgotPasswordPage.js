class ForgotPasswordPage {
  forgotLink() {
    return cy.contains('Forgot your password?')
  }

  username() {
    return cy.get("input[placeholder='Username']")
  }

  resetButton() {
    return cy.get("button[type='submit']")
  }

  cancelButton() {
    return cy.contains('Cancel')
  }
}

export default new ForgotPasswordPage()
