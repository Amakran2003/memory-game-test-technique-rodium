describe("Memory Game E2E Tests", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  describe("Modal Tests", () => {
    it("should display the modal on page load", () => {
      cy.get(".modal-overlay").should("exist");
      cy.get(".modal-content").should("exist");
      cy.get("h1").should("contain", "Memory Game");
    });

    it("should have username input field in modal", () => {
      cy.get(".modal-input").should("exist");
      cy.get(".modal-input").should("have.attr", "placeholder", "Votre pseudo...");
    });

    it("should have submit button in modal", () => {
      cy.get(".modal-btn").should("exist");
      cy.get(".modal-btn").should("contain", "Commencer");
    });

    it("should show error for empty username", () => {
      cy.get(".modal-btn").click();
      cy.get(".modal-error").should("exist");
      cy.get(".modal-error").should("contain", "Veuillez entrer un pseudo");
    });

    it("should show error for username with less than 2 characters", () => {
      cy.get(".modal-input").type("a");
      cy.get(".modal-btn").click();
      cy.get(".modal-error").should("exist");
      cy.get(".modal-error").should("contain", "au moins 2 caractères");
    });

    it("should dismiss error when typing in input", () => {
      cy.get(".modal-btn").click();
      cy.get(".modal-error").should("exist");
      cy.get(".modal-input").type("Jo");
      cy.get(".modal-error").should("not.exist");
    });

    it("should proceed to game with valid username", () => {
      cy.get(".modal-input").type("Player1");
      cy.get(".modal-btn").click();
      cy.get(".modal-overlay").should("not.exist");
      cy.get(".game-container").should("exist");
      cy.get(".board").should("exist");
    });
  });

  describe("Game Board Tests", () => {
    beforeEach(() => {
      // Submit modal first
      cy.get(".modal-input").type("TestPlayer");
      cy.get(".modal-btn").click();
    });

    it("should display the game board with cards", () => {
      cy.get(".board").should("exist");
      cy.get(".card").should("have.length.greaterThan", 0);
    });

    it("should flip a card on click", () => {
      cy.get(".card").first().click();
      cy.get(".card").first().should("have.class", "flipped");
    });

    it("should flip two cards and check for match logic", () => {
      cy.get(".card").eq(0).click();
      cy.get(".card").eq(1).click();
      cy.wait(1500);
    });

    it("should display pause button and toggle pause state", () => {
      cy.get(".pause-btn").should("exist");
      cy.get(".pause-btn").click();
      cy.get(".pause-overlay").should("exist");
      cy.get(".reprendre-btn").should("exist");
    });

    it("should display timer during gameplay", () => {
      cy.get(".card").first().click();
      cy.get(".game-stats").should("exist");
      cy.get(".game-stats").should("contain", "Temps");
    });

    it("should display move counter", () => {
      cy.get(".card").eq(0).click();
      cy.get(".card").eq(1).click();
      cy.get(".game-stats").should("exist");
      cy.get(".game-stats").should("contain", "Coups");
    });

    it("should display pairs counter", () => {
      cy.get(".game-stats").should("contain", "Paires");
    });
  });

  describe("Scoreboard Tests", () => {
    beforeEach(() => {
      cy.get(".modal-input").type("TestPlayer");
      cy.get(".modal-btn").click();
    });

    it("should have a button to view scores", () => {
      cy.get(".score-btn").should("exist");
    });

    it("should show scoreboard when clicking view scores", () => {
      cy.get(".score-btn").click();
      cy.get(".scoreboard-container").should("exist");
      cy.get("h2").should("contain", "Meilleurs Scores");
    });

    it("should go back from scoreboard to board", () => {
      cy.get(".score-btn").click();
      cy.get(".scoreboard-btn").click();
      cy.get(".board").should("exist");
    });

    it("should display replay button", () => {
      cy.get(".replay-btn").should("exist");
      cy.get(".replay-btn").should("contain", "Rejouer");
    });
  });
});
