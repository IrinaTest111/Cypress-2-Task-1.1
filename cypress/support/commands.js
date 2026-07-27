Cypress.Commands.add('loginAsAdmin', () => {
  cy.visit('/admin/login.html');
  
  cy.fixture('users').then((users) => {
    cy.fixture('selectors').then((sel) => {
      cy.get(sel.loginPage.emailInput).type(users.validUser.email);
      cy.get(sel.loginPage.passwordInput).type(users.validUser.password);
      cy.get(sel.loginPage.submitButton).click();
    });
  });
});


Cypress.Commands.add('bookTicket', (dayIndex = 0) => {
  cy.fixture('selectors').then((sel) => {
    
    cy.get(sel.mainPage.navDays).eq(dayIndex).click();
     
    cy.get(sel.mainPage.seanceTimeLinks).first().click();
       
    cy.fixture('seats').then((seats) => {
      seats.forEach(seat => {
        cy.get(`.buying-scheme__row:nth-child(${seat.row}) .buying-scheme__chair_standart`)
          .eq(seat.seat - 1)
          .click();
      });
    });
       
    cy.get(sel.hallPage.acceptButton).click();
    
    cy.get('.acceptin-button').click();
  });
});