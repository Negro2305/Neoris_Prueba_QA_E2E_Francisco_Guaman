describe('Flujo E2E de compra en SauceDemo', () => {

  it('Debe completar una compra exitosa', () => {
    // Visitar la página
    cy.visit('https://www.saucedemo.com/');

    // Login
    cy.fixture('user').then(user => {
      cy.get('#user-name').type(user.username);
      cy.get('#password').type(user.password);
    });
    cy.get('#login-button').click();

    // Agregar productos al carrito
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Ir al carrito
    cy.get('.shopping_cart_link').click();

    // Verificar productos en el carrito
    cy.get('.cart_item').should('have.length', 2);

    // Checkout
    cy.get('[data-test="checkout"]').click();

    // Llenar formulario de compra
    cy.get('[data-test="firstName"]').type('Juan');
    cy.get('[data-test="lastName"]').type('Pérez');
    cy.get('[data-test="postalCode"]').type('08001');
    cy.get('[data-test="continue"]').click();

    // Finalizar compra
    cy.get('[data-test="finish"]').click();

    // Confirmación
    cy.contains('Thank you for your order!').should('be.visible');

    // Captura
    cy.screenshot('orden_exitosa');
  });
});
