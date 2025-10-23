describe('Login Page Test', () => {

  beforeEach(() => {
    cy.visit('login.html'); // path to your HTML file
  });

  it('Should load the login page', () => {
    cy.title().should('eq', 'Login Page');
  });

  it('Should login successfully with correct credentials', () => {
    cy.get('input[name="username"]').type('testuser');
    cy.get('input[name="password"]').type('123456');
    cy.get('button[type="submit"]').click();
    cy.get('#message').should('contain.text', 'Login Successful');
  });

  it('Should show error with wrong credentials', () => {
    cy.get('input[name="username"]').type('wronguser');
    cy.get('input[name="password"]').type('wrongpass');
    cy.get('button[type="submit"]').click();
    cy.get('#message').should('contain.text', 'Invalid Credentials');
  });

});
