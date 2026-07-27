describe('Admin panel login tests', () => {
  let users;

  before(() => {
  
    cy.fixture('users').then((data) => {
      users = data;
    });
  });

  beforeEach(() => {
    cy.visit('/admin');
    cy.get('.login__form', { timeout: 10000 }).should('be.visible');
  });

  it('Happy path - Must log in with the correct email and password', () => {
   
    cy.get('.login__input[type="email"]').type(users.validUser.email);
    cy.get('.login__input[type="password"]').type(users.validUser.password);
    cy.get('.login__button').click();

    cy.url({ timeout: 10000 }).should('include', '/admin');
    cy.get('.page-header__subtitle', { timeout: 10000 }).should('be.visible');
  });

  it('Sad path - Should NOT log in with invalid credentials', () => {
   
    cy.get('.login__input[type="email"]').type(users.invalidUser.email);
    cy.get('.login__input[type="password"]').type(users.invalidUser.password);
    cy.get('.login__button').click();

    cy.wait(2000);
    
    cy.get('.page-header__subtitle').should('not.exist');
    cy.url().should('include', 'admin');
  });
});