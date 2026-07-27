describe('Ticket booking tests', () => {
  let sel;

  before(() => {
    cy.fixture('selectors').then((selectors) => {
      sel = selectors;
    });
  });

  beforeEach(() => {
    cy.visit('/');
    cy.get('.page-nav', { timeout: 10000 }).should('exist');
  });

  it('I need to book a ticket for the first available screening', () => {
    
    cy.get('.page-nav__day')
      .not('.page-nav__day_today')
      .first()
      .click();

    cy.wait(2000);

    cy.get('.movie-seances__time')
      .not('[style*="pointer-events: none"]')
      .not('.acceptin-button-disabled')
      .first()
      .click({ force: true });
    
    cy.url({ timeout: 10000 }).should('include', '/client/hall');
    
    cy.get('.buying-scheme__chair')
      .not('.buying-scheme__chair_taken')
      .first()
      .click();
    
    cy.get('.acceptin-button').click();
      
    cy.get('.ticket__check-title', { timeout: 10000 }).should('be.visible');
    
    cy.get('.acceptin-button').click();
       
  });
});