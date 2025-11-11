describe("Home Page", () => {
    it("intercepts and mocks API albums", () => {
        cy.intercept("GET", "/api/albums", {
            statusCode: 200,
            body: [
                {
                    id: 1,
                    name: "Hey World",
                    release_date: 1741430092048,
                    author_name: "Sebastian Yatra",
                    author_id: 1
                }
            ]
        }).as("getApiAlbums");

        cy.visit("/");
        cy.wait("@getApiAlbums");

        cy.contains("Hey World").should("be.visible");
    });

    it("intercepts and mocks API albums on error", () => {
        cy.intercept("GET", "/api/albums", {
            statusCode: 500,
            body: [
                {
                    id: 1,
                    name: "Hey World",
                    release_date: 1741430092048,
                    author_name: "Sebastian Yatra",
                    author_id: 1
                }
            ]
        }).as("getApiAlbumsError");

        cy.visit("/");
        cy.wait("@getApiAlbumsError");

        cy.get('[data-cy="ApiAlbumsError"]').should("be.visible");
    });

    it("mocks search and response for search", () => {
        cy.intercept("GET", "api/search/Ga", {
            statusCode: 200,
            body: {
                songs: [
                    {
                        id: 12,
                        name: "Again",
                        album_name: "Gallery",
                        author_name: "Sebastian Yatra"
                    }
                ],
                albums: [
                    {
                        id: 5,
                        name: "Gallery",
                        release_date: 1738399400581,
                        author_name: "Sebastian Yatra",
                        author_id: 1
                    }
                ],
                authors: [
                    {
                        id: 4,
                        name: "Martin Garrix",
                        bio: "Possimus capitulus amo deduco velit animi. At ascisco deleniti versus temporibus cupiditate possimus. Deludo crux error nisi adnuo tantillus amo cibus subito tergiversatio. Creo spiculum bibo venio tracto apto voluptatem. Ullus depopulo animadverto tot administratio absens abeo."
                    }
                ]
            }
        }).as("getApiSearch");

        cy.visit("/search?q=Ga");
        cy.wait("@getApiSearch");

        cy.get('[data-cy="songs"]').contains("Again").should("be.visible");
        cy.get('[data-cy="songs"]').contains("Gallery").should("be.visible");
        cy.get('[data-cy="authors"]').contains("Martin Garrix").should("be.visible");
    });

    it("intercepts and mocks API albums", () => {
        cy.intercept("GET", "/api/albums", {
            statusCode: 200,
            body: [
                {
                    id: 1,
                    name: "Hey World",
                    release_date: 1741430092048,
                    author_name: "Sebastian Yatra",
                    author_id: 1
                }
            ]
        }).as("getApiAlbums");

        cy.visit("/");

        cy.contains("Loading").should("be.visible");

        cy.wait("@getApiAlbums");

        cy.contains("Loading").should("not.exist");
    });
});
