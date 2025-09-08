/// <reference types="cypress" />


// funcionalidade
describe("Buscar Dispositivo", () => {

//cenário de teste
  it("Buscar um dispositivo existente", () => {
    cy.request({
      method: 'GET',
      url: "https://api.restful-api.dev/objects/3",
    }).then((response) => {
        expect(response.status).to.eq(200) //valida o status 200
        expect(response.body.id).to.eq("3") //valida o id do dispositivo
        expect(response.body.name).to.eq("Apple iPhone 12 Pro Max") //valida o nome do dispositivo
        
    })
})

//cenário de teste
    it("Buscar dispositivo inexistente", () => {
      cy.request({
      method: 'GET',
      url: "https://api.restful-api.dev/objects/351526542685416841",
      failOnStatusCode: false //ignora o erro 404, pois é o esperado
    }).then((response) => {
        expect(response.status).to.eq(404); //valida o status 404
    })
})

//cenário de teste
    it("Buscar dispositivo com string", () => {
      cy.request({
      method: 'GET',
      url: "https://api.restful-api.dev/objects/abcde",
      failOnStatusCode: false //ignora o erro 404, pois é o esperado
    }).then((response) => {
        expect(response.status).to.eq(404); //valida o status 404
    })
})

//cenário de teste
    it("Buscar dispositivo com string vazia", () => {
      cy.request({
      method: 'GET',
      url: "https://api.restful-api.dev/objects/",
    }).then((response) => {
        expect(response.status).to.eq(200); //nessa api, retorna 200 e uma lista vazia
    })
})
})



