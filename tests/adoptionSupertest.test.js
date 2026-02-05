const supertest=require("supertest")
const mongoose=require("mongoose")
const {expect}=require("chai")
const adoptionDao=require("../src/dao/adoptionDao")
const Pet=require("../src/models/petModel")
const User=require("../src/models/userModel")
const config=require("../src/config/config")
const requester=supertest("http://localhost:8080")


describe("Test de Adoption Endpoints", function(){

    this.timeout(10000)

    before(function() {
        this.adoptions= new adoptionDao()
    })
    before(async function() {
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(config.MongoCon)
        }
        await User.deleteMany({})
        await Pet.deleteMany({});
    })

    it("Endpoint para ver todas las adopciones", async function(){
        const response= await requester.get("/api/adoption")

        expect(response.status).to.be.equal(200)
        expect(response.body.payload).to.be.a("array")
        expect(response.body.status).to.be.equal("success")
    })


    it("Endpoint para ver una adoption por Id", async function(){
        
        const user={
            first_name: "Phillip",
            last_name:"Fry",
            email:"phil.fry@gmail.com",
            password:"1234"
        }

        const pet= {
            name:"Toto",
            specie:"Gato"
        }

        const owner= await requester.post("/api/user").send(user)
        expect(owner.status).to.be.equal(200)

        const mascota= await requester.post("/api/pet").send(pet)
        expect(mascota.status).to.be.equal(200)

        const idU= owner.body.payload._id
        const idP= mascota.body.payload._id

        const response= await requester.post(`/api/adoption/${idP}/user/${idU}`)

        const idA= response.body.payload._id

        const adoptPorId= await requester.get(`/api/adoption/${idA}`)

        expect(adoptPorId.body.payload._id).to.be.equal(idA)
    })

    it("Endpoint para crear una adopcion", async function(){

        const user={
            first_name: "Maggie",
            last_name:"Simpson",
            email:"maggie.s@gmail.com",
            password:"1234"
        }

        const pet= {
            name:"Coco",
            specie:"Perro"
        }

        const owner= await requester.post("/api/user").send(user)
        expect(owner.status).to.be.equal(200)

        const mascota= await requester.post("/api/pet").send(pet)
        expect(mascota.status).to.be.equal(200)

        const idU= owner.body.payload._id
        const idP= mascota.body.payload._id

        const response= await requester.post(`/api/adoption/${idP}/user/${idU}`)
        expect(response.body.payload.owner).to.be.equal(idU)
    })
})