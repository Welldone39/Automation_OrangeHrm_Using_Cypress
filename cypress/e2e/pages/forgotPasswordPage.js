class ForgotPasswordPage {

  visit() {
    cy.visit('/auth/requestPasswordResetCode')
    
  }

  forgotLink() {
    return cy.contains('Forgot your password?')
  }

  usernameInput() {
    return cy.get("input[placeholder='Username']")
  }

  resetButton() {
    return cy.get("button[type='submit']")
  }

  cancelButton() {
    return cy.contains('Cancel')
  }

  requiredMessage() {
    return cy.get('.oxd-input-group__message')
  }

  successMessage() {
    return cy.contains('Reset Password link sent successfully')
  }
}

export default new ForgotPasswordPage()
