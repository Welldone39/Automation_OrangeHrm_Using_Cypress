class ForgotPasswordSuccessPage {
  successTitle() {
    return cy.contains('Reset Password link sent successfully')
  }
}

export default new ForgotPasswordSuccessPage()
