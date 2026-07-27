describe('Ticket booking tests', () => {
  let sel;

  before(() => {
    cy.fixture('selectors').then((selectors) => {
      sel = selectors;
    });
  });

  it('I need to book a ticket for the first available screening from admin', () => {
    
    cy.visit('/admin');
    cy.get('.login__input[type="email"]').type('qamid@qamid.ru');
    cy.get('.login__input[type="password"]').type('qamid');
    cy.get('.login__button').click();
    
    cy.get('.conf-step__movies', { timeout: 10000 }).should('be.visible');
    
    
    cy.get('.conf-step__movie-title').first().then(($title) => {
      const movieTitle = $title.text().trim();
      cy.log('Фильм из админки: ' + movieTitle);
      
      
      cy.visit('/');
      cy.get('.page-nav', { timeout: 10000 }).should('exist');
      
      
      cy.get('.page-nav__day')
        .not('.page-nav__day_today')
        .first()
        .click();
      
      cy.wait(2000);
      
      
      cy.get('.movie')
        .filter((index, el) => {
          return Cypress.$(el).find('.movie__title').text().trim() === movieTitle;
        })
        .find('.movie-seances__time')
        .not('[style*="pointer-events: none"]')
        .not('.acceptin-button-disabled')
        .first()
        .click({ force: true });
      
      
      cy.url({ timeout: 10000 }).should('include', '/client/hall');
      cy.get('.buying-scheme__chair').not('.buying-scheme__chair_taken').first().click();
      cy.get('.acceptin-button').click();
      cy.get('.ticket__check-title', { timeout: 10000 }).should('be.visible');
      cy.get('.acceptin-button').click();
      cy.url({ timeout: 10000 }).should('include', '/client/ticket.php');
      cy.get('.ticket__info-qr', { timeout: 10000 }).should('be.visible');
    });
  });
});