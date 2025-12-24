describe('SecureBank - Login Tests', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.clock();
    });

    it('should load the page successfully', () => {
        cy.get('[data-cy="bank-name"]').first().should('contain', 'SecureBank');
        cy.get('[data-cy="login-title"]').should('contain', 'Secure Login');
        cy.get('[data-cy="login-form"]').should('be.visible');
    });

    it('should handle a successful login', () => {
        cy.login('test@bank.com', '123456');

        cy.get('[data-cy="loading"]').should('be.visible');
        cy.tick(2000);

        cy.get('[data-cy="dashboard"]').should('be.visible');
        cy.get('[data-cy="balance"]').should('contain', '₺15,000.00');
        cy.get('[data-cy="welcome-message"]').should('contain', 'Welcome');
    });

    it('should show an error for incorrect login credentials', () => {
        cy.login('wrong@mail.com', 'wrongpass');

        cy.get('[data-cy="loading"]').should('be.visible');
        cy.tick(2000);

        cy.get('[data-cy="error-message"]').should('be.visible');
        cy.get('[data-cy="dashboard"]').should('not.be.visible');
    });

    it('should logout correctly', () => {
        cy.login('test@bank.com', '123456');
        cy.tick(2000);

        cy.get('[data-cy="logout-button"]').click();
        cy.get('[data-cy="login-form"]').should('be.visible');
    });
});


// ---------------------------------------------------------
// FIXED MONEY TRANSFER TESTS
// ---------------------------------------------------------

describe('Money Transfer Tests (Sidebar Navigation)', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.clock();
        cy.login('test@bank.com', '123456');
        cy.tick(2000);
    });

    it('should complete a successful transfer', () => {
        // Navigate to transfer page
        cy.get('[data-cy="menu-transfer"]').click();
        cy.get('[data-cy="transfer-page"]').should('be.visible');

        // Fill in transfer details
        cy.get('[data-cy="recipient-name"]').type('Jane Doe');
        cy.get('[data-cy="transfer-amount"]').type('500');
        
        // Submit the form
        cy.get('[data-cy="transfer-button"]').click();

        // Wait for the async operation to complete
        cy.tick(2000);

        // Check success message appears
        cy.get('[data-cy="transfer-success"]')
            .should('be.visible')
            .and('contain', 'Jane Doe')
            .and('contain', '₺500.00');

        // Navigate back to dashboard to check updated balance
        cy.get('[data-cy="menu-dashboard"]').click();
        
        // Verify balance was updated correctly (15000 - 500 = 14500)
        // The balance element contains the full text with currency symbol
        cy.get('[data-cy="balance"]').should('have.text', '₺14,500.00');
    });

    it('should add transaction to history', () => {
        cy.get('[data-cy="menu-transfer"]').click();

        cy.get('[data-cy="recipient-name"]').type('Ali');
        cy.get('[data-cy="transfer-amount"]').type('300');
        cy.get('[data-cy="transfer-button"]').click();

        cy.tick(2000);

        // Navigate to history page
        cy.get('[data-cy="menu-history"]').click();
        cy.get('[data-cy="history-page"]').should('be.visible');

        // Check transaction was added
        cy.get('[data-cy="transaction-history"] li')
            .should('have.length.at.least', 1)
            .first()
            .should('contain', 'Ali')
            .and('contain', '₺300.00');
    });

    it('should show disabled button and loading text during transfer', () => {
        cy.get('[data-cy="menu-transfer"]').click();

        cy.get('[data-cy="recipient-name"]').type('Test User');
        cy.get('[data-cy="transfer-amount"]').type('100');
        
        // Submit form
        cy.get('[data-cy="transfer-button"]').click();

        // Check immediately that button is disabled (without tick)
        // Use {timeout: 0} to check the current state without retrying
        cy.get('[data-cy="transfer-button"]').should('have.attr', 'disabled');
        cy.get('[data-cy="transfer-text"]').should('not.be.visible');
        cy.get('[data-cy="transfer-loading"]').should('be.visible');

        // Complete the async operation
        cy.tick(2000);

        // Button should be re-enabled after completion
        cy.get('[data-cy="transfer-button"]').should('not.have.attr', 'disabled');
        cy.get('[data-cy="transfer-text"]').should('be.visible');
        cy.get('[data-cy="transfer-loading"]').should('not.be.visible');
    });

    it('should show invalid amount error', () => {
        cy.get('[data-cy="menu-transfer"]').click();

        cy.get('[data-cy="recipient-name"]').type('Test');
        cy.get('[data-cy="transfer-amount"]').type('-50');

        cy.get('[data-cy="transfer-button"]').click();
        cy.tick(2000);

        cy.get('[data-cy="transfer-error"]')
            .should('be.visible')
            .and('contain', 'Invalid amount');
    });

    it('should show insufficient funds error', () => {
        cy.get('[data-cy="menu-transfer"]').click();

        cy.get('[data-cy="recipient-name"]').type('Rich Guy');
        cy.get('[data-cy="transfer-amount"]').type('20000');

        cy.get('[data-cy="transfer-button"]').click();
        cy.tick(2000);

        cy.get('[data-cy="transfer-error"]')
            .should('be.visible')
            .and('contain', 'Insufficient funds');
    });

});