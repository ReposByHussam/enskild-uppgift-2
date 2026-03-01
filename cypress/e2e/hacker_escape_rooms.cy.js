describe("Hacker Escape Rooms basic test",()=>{
    it("the page should load in loclhost:5080 and show the title",()=>{
        // Visit the base URL defined in cypress.config.js
        cy.visit('/');

        //check that the page is up and working without any 404/500 errors
        cy.location("href").should("include","localhost");

        // Check H1 title 
        cy.get("h1")
        .should("be.visible")
        .and("contain.text","Hacker Escape Rooms");
    });
});