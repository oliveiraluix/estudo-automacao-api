/// <reference types="cypress" />

// funcionalidade
describe("Buscar Dispositivo", () => {

  // cenário de teste
  it("Buscar um dispositivo existente", () => {
    const payload = {
      "firstname": "Luiz",
      "lastname": "Oliveira",
      "totalprice": 500,
      "depositpaid": true,
      "bookingdates": {
        "checkin": "2026-01-01",
        "checkout": "2026-01-31"
      },
      "additionalneeds": "Quero café!"
    }
    cy.request({
      method: 'POST',
      url: "https://restful-booker.herokuapp.com/booking",
      body: payload
    }).then((response) => {
        expect(response.status).to.eq(200) //valida o status 200
        expect(response.body).to.have.property('bookingid') //valida que retornou o id da reserva
        expect(response.body.booking).to.deep.equal(payload) //valida que os dados da reserva são iguais ao payload enviado
        expect(response.body.booking.firstname).to.eq("Luiz") //valida o nome do cliente
    })
  })

  //Alterar a reserva
  /*it("Alterar uma reserva existente", () => {
    const payload = {
      "firstname": "Luiz",
      "lastname": "Oliveira",
      "totalprice": 600,
        "depositpaid": false,
        "bookingdates": {
            "checkin": "2026-02-01",
            "checkout": "2026-02-31"
        },
        "additionalneeds": "Quero Café!"
    }
    cy.request({
      method: 'PUT',
      url: "https://restful-booker.herokuapp.com/booking/1",
      body: payload
    }).then((response) => {
        expect(response.status).to.eq(200) //valida o status 200
        expect(response.body).to.have.property('bookingid') //valida que retornou o id da reserva
        expect(response.body.booking).to.deep.equal(payload) //valida que os dados da reserva são iguais ao payload enviado
    })
  })*/

})