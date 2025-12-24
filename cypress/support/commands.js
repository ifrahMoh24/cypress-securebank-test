// cypress/support/commands.js

// LOGIN
Cypress.Commands.add('login', (username, password) => {
    cy.get('[data-cy="username-input"]').type(username);
    cy.get('[data-cy="password-input"]').type(password);
    cy.get('[data-cy="login-button"]').click();
});

// LOGIN + WAIT FOR DASHBOARD (MATCHES YOUR 2s TIMEOUT)
Cypress.Commands.add('loginAndWait', (username, password) => {
    cy.login(username, password);
    cy.tick(2000); // your app waits 2 seconds
    cy.get('[data-cy="dashboard"]').should('be.visible');
});

// MAKE TRANSFER
Cypress.Commands.add('makeTransfer', (recipient, amount) => {
    cy.get('[data-cy="recipient-name"]').type(recipient);
    cy.get('[data-cy="transfer-amount"]').type(amount);
    cy.get('[data-cy="transfer-button"]').click();
    cy.tick(2000); // wait for transfer to finish
});

// CHECK BALANCE EXACTLY
Cypress.Commands.add('checkBalance', (expected) => {
    cy.get('[data-cy="balance"]').should('contain', expected);
});

// WAIT FOR SUCCESS MESSAGE
Cypress.Commands.add('waitForTransferSuccess', () => {
    cy.get('[data-cy="transfer-success"]')
        .should('be.visible');
});

// WAIT FOR ERROR MESSAGE
Cypress.Commands.add('waitForTransferError', () => {
    cy.get('[data-cy="transfer-error"]')
        .should('be.visible');
});
