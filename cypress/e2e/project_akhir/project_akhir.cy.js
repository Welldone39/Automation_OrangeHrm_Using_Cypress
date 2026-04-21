import loginPage from "../pages/loginPage";
import forgotPasswordPage from "../pages/forgotPasswordPage";
import forgotPasswordSucces from "../pages/forgotPasswordSucces";

describe('Scenario Verify function login', () => {

  beforeEach(() => {
  cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

  cy.url().should('include', '/auth/login')

  cy.get('input[name="username"]', { timeout: 10000 })
    .should('be.visible')
})

  it('TC001 - Verify Access login page', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.url().should('include', '/auth/login')
  })

  it('TC002 - Login With Valid Credentials', () => {
    cy.fixture('loginData').then((data) => {

      loginPage.login(
        data.validUser.username,
        data.validUser.password
      )

      cy.url().should('include', '/dashboard')
    })
  })

  it('TC003 - Login With Invalid Username', () => {
    cy.fixture('loginData').then((data) => {

      loginPage.login(
        data.invalidUser.username,
        data.invalidUser.password
      )

      loginPage.errorMessage()
        .should('be.visible')
        .and('contain.text', 'Invalid credentials')

    })
  })

  it('TC004 - Login With Invalid Password', () => {
    cy.fixture('loginData').then((data) => {

      loginPage.login(
        data.invalidPassword.username,
        data.invalidPassword.password
      )

      loginPage.errorMessage()
        .should('contain.text', 'Invalid credentials')
    })
  })

  it('TC005 - Username field validation is required', () => {
    loginPage.passwordInput().type('admin123')
    loginPage.loginButton().click()
    loginPage.assertRequired(loginPage.usernameInput())

  })

  it('TC006 - Password field validation is required', () => {
    loginPage.usernameInput().type('Admin')
    loginPage.loginButton().click()
    loginPage.assertRequired(loginPage.passwordInput())
  })

  it('TC007 - Login field validation is required', () => {

    loginPage.loginButton().click()
    loginPage.assertRequired(loginPage.usernameInput())
    loginPage.assertRequired(loginPage.passwordInput())
  })

  it('TC008 - Hide Password', () => {

    loginPage.passwordInput()
      .type('admin123')
      .should('have.attr', 'type', 'password')
  })

  it('TC009 - Form Reset After Refresh', () => {
    cy.intercept('GET', '**/auth/login').as('refreshLogin')

    loginPage.usernameInput().type('Admin')
    loginPage.passwordInput().type('admin123')

    cy.reload()

    loginPage.usernameInput({timeout: 15000})
      .should('be.visible')
      .and('have.value', '')
    loginPage.passwordInput({timeout: 15000})
      .should('be.visible')
      .and('have.value', '')
  })

    it('TC010 - Verify LinkedIn redirect', () => {

      loginPage.socialLinkedIn()
        .should('be.visible')
        .invoke('removeAttr', 'target')
        .click()

      cy.origin('https://www.linkedin.com', () => {
        cy.url().should('include', 'linkedin.com')
      })
    })
    
    it('TC011 - Verify Facebook redirect', () => {
      loginPage.socialFacebook()
        .should('be.visible')
        .invoke('removeAttr', 'target')
        .click()

      cy.origin('https://www.facebook.com', () => {
      cy.url().should('include', 'facebook.com')
      })
   
    })

    it('TC012 - Verify Direct X/Twitter', () => {
       loginPage.socialTwitter()
      .should('be.visible')
      .and('have.attr', 'href')
      .and('include', 'twitter.com')

    loginPage.socialTwitter()
      .invoke('removeAttr', 'target')
      .click()

      cy.origin('https://x.com', () => {
      cy.url().should('include', 'orangehrm')
      })
    })

    it('TC013 - Verify Direct Youtube', () => {
    loginPage.socialYoutube()
    .should('be.visible')
    .and('have.attr', 'target', '_blank')
    .and('have.attr', 'href')
    .and('include', 'youtube.com')
    })


    it('TC014 - Verify OrangeHRM footer link redirect URL', () => {

      //  loginPage.footerhrm()
      // .should('be.visible')
      // .invoke('removeAttr', 'target')
      // .click()

      // cy.origin('https://www.orangehrm.com', () => {
      //   cy.location('href').should('include', 'orangehrm')
      // })

      //tanpa click, karena load error mulu
        loginPage.footerhrm()
        .should('be.visible')
        .and('have.attr', 'href')
        .and('include', 'orangehrm.com')
    })


  it('TC015 - Access Forgot Password page', () => {
    cy.contains('Forgot your password?').click()
    cy.url().should('include', '/requestPasswordResetCode')
    cy.contains('Reset Password').should('be.visible')
  })

    it('TC016 Username field validation is required', () => {
    forgotPasswordPage.visit()
    forgotPasswordPage.resetButton().click()
    forgotPasswordPage.requiredMessage()
    .should('be.visible')
    .and('contain.text', 'Required')
    })


    it('TC017 Submit forgot password with valid username', () => {

    forgotPasswordPage.visit()

    forgotPasswordPage.usernameInput()
        .should('be.visible')
        .type('Wildan')

    forgotPasswordPage.resetButton()
        .click({ force: true })

    cy.wait('@sendPasswordReset', { timeout: 15000 })
        .its('response.statusCode')
        .should('be.oneOf', [200, 302])

    cy.contains(/Reset Password link sent/i)
        .should('be.visible')

      forgotPasswordSucces.successTitle().should('be.visible')
    })

    it('TC018 Submit forgot password with invalid username', () => {

    cy.intercept(
        '**/auth/sendPasswordReset**'
    ).as('sendPasswordReset')

    forgotPasswordPage.visit()

    forgotPasswordPage.usernameInput()
        .should('be.visible')
        .type('Wildan')

    forgotPasswordPage.resetButton()
        .click({ force: true })

    cy.wait('@sendPasswordReset', { timeout: 15000 })
        .its('response.statusCode')
        .should('be.oneOf', [200, 302])

    cy.contains(/Reset Password link sent/i)
        .should('be.visible')
    })

    it('TC019 Cancel button redirects to Login page', () => {

    // cy.intercept(
    //     'GET',
    //     '**/auth/login'
    // ).as('backToLogin')

    forgotPasswordPage.visit()

    forgotPasswordPage.cancelButton().click()

    cy.url().should('include', '/auth/login')
    })

    it('TC020 Refresh clears username field', () => {

    forgotPasswordPage.visit()

    forgotPasswordPage.usernameInput()
        .type('Admin')
        .should('have.value', 'Admin')

    cy.reload()

    forgotPasswordPage.usernameInput({ timeout: 15000 })
        .should('be.visible')
        .and('have.value', '')
    })
    

})
