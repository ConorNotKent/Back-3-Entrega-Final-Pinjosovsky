const supertest=require("supertest")
const mongoose=require("mongoose")
const {expect}=require("chai")
const petDao = require("../src/dao/petDao")
const Pet=require("../src/models/petModel")
const config=require("../src/config/config")

const requester=supertest("http://localhost:8080")


describe("Test de Pet Endpoints", function(){

    this.timeout(10000)

    before(function() {
        this.pets= new petDao()
    })

    before(async function() {
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(config.MongoCon);
        }
        await Pet.deleteMany({});
    });


    it("Endpoint para crear un usuario", async function(){
        const info={
            name:"Ayudante de Santa",
            specie:"Perro"
        }

        const response= await requester.post("/api/pet").send(info)

        expect(response.body.payload.name).to.be.equal("Ayudante de Santa")
    })

    it("Endpoint para ver todas las mascotas", async function(){

        const response= await requester.get("/api/pet")

        expect(response.status).to.be.equal(200)
        expect(response.body).to.have.property("status", "success")
        expect(response.body.payload).to.be.a("array")
    })

    it("Endpoint para ver una mascota por id", async function(){

        const info={
            name:"Jin",
            specie:"Gato"
        }

        const user= await requester.post("/api/pet").send(info)
        const id= user.body.payload._id

        const response= await requester.get(`/api/pet/${id}`)

        expect(response.status).to.be.equal(200)
        expect(response.body.payload.name).to.have.equal("Jin")
    })

    it("Endpoint actualizar informacion de mascota", async function(){
        const info={
            name:"Bola de Nieve",
            specie:"Conejo"
        }

        const user= await requester.post("/api/pet").send(info)
        const id= user.body.payload._id

        const update={name:"Pupi"}

        const response= await requester.put(`/api/pet/${id}`).send(update)

        expect(response.status).to.be.equal(200)
        expect(response.body.payload.name).to.be.equal("Pupi")

    })

    it("Endpoint para eliminar un usuario",  async function(){
        const info={
            name:"Piki",
            specie:"Pajaro"
        }

        const userDelete= await requester.post("/api/pet").send(info)
        const id= userDelete.body.payload._id

        const response= await requester.delete(`/api/pet/${id}`)

        expect(response.status).to.be.equal(200)
        expect(response.body.payload).to.be.a("array")
        const petExiste= await requester.get(`/api/pet/${id}`)
        expect(petExiste.status).to.be.equal(404)
    })
})