describe('Homepage tests', () => {
  let sel;
  let testData;

  before(() => {
    cy.fixture('selectors').then((selectors) => {
      sel = selectors;
    });
    cy.fixture('main-page-data').then((data) => {
      testData = data;
    });
  });

  beforeEach(() => {
    cy.visit('/');
  });

  it('The page must load with a title', () => {
    cy.get('.page-header__title').should('contain', testData.pageTitle);
  });

  it('Movies should be displayed', () => {
    cy.get('.movie').should('have.length.greaterThan', 0);
  });

  it('The 7 days of the week should be displayed', () => {
    cy.get(sel.mainPage.dayNav).should('have.length', testData.expectedDaysCount);
  });

  it('When a day of the week is clicked, it becomes selected', () => {
    cy.get(sel.mainPage.dayNav).eq(1).click();
    cy.get(sel.mainPage.dayNav).eq(1).should('have.class', testData.selectedDayClass);
    cy.get(sel.mainPage.dayNav).eq(0).should('not.have.class', testData.selectedDayClass);
  });
});