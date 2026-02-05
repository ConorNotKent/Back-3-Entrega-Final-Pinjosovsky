const supertest=require("supertest")
const mongoose=require("mongoose")
const {expect}=require("chai")
const userDao = require("../src/dao/userDao")
const userModel=require("../src/models/userModel")
const config=require("../src/config/config")

const requester=supertest("http://localhost:8080")

describe("Test de User Endpoints", function(){
    this.timeout(10000)
    let cookieInfo

    before(function() {
        this.users= new userDao()
    })

    before(async function() {
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(config.MongoCon);
        }
        await userModel.deleteMany({});
    });


    it("Endpoint para crear un usuario", async function(){

        const info={
            first_name: "Homero",
            last_name:"Simpson",
            email:"homero.s@gmail.com",
            password:"1234"
        }

        const response= await requester.post("/api/user").send(info)

        expect(response.body.payload.email).to.be.equal("homero.s@gmail.com")
    })

    it("Endpoint para ver todos los usuarios", async function(){

        const response= await requester.get("/api/user")

        expect(response.status).to.be.equal(200)
        expect(response.body).to.have.property("status", "success")
        expect(response.body.payload).to.be.a("array")
    })

    it("Endpoint para ver un usuario por id", async function(){

        const info={
            first_name: "Marge",
            last_name:"Simpson",
            email:"marge.s@gmail.com",
            password:"1234"
        }

        const user= await requester.post("/api/user").send(info)
        const id= user.body.payload._id

        const response= await requester.get(`/api/user/${id}`)

        expect(response.status).to.be.equal(200)
        expect(response.body.payload.email).to.have.equal("marge.s@gmail.com")
    })

    it("Endpoint actualizar informacion de usuario", async function(){
        const info={
            first_name: "Lisa",
            last_name:"Simpson",
            email:"lisa.s@gmail.com",
            password:"1234"
        }

        const user= await requester.post("/api/user").send(info)
        const id= user.body.payload._id

        const update={email: "lalolanda@gmail.com"}

        const response= await requester.put(`/api/user/${id}`).send(update)

        expect(response.status).to.be.equal(200)
        expect(response.body.payload.email).to.be.equal("lalolanda@gmail.com")

    })

    it("Endpoint para eliminar un usuario",  async function(){
        const info={
            first_name: "Bart",
            last_name:"Simpson",
            email:"bart.s@gmail.com",
            password:"1234"
        }

        const userDelete= await requester.post("/api/user").send(info)
        const id= userDelete.body.payload._id

        const response= await requester.delete(`/api/user/${id}`)

        expect(response.status).to.be.equal(200)
        expect(response.body.payload).to.be.a("array")
        const chequearExiste= await requester.get(`/api/user/${id}`)
        expect(chequearExiste.status).to.be.equal(404)
    })

    it("Endpoint para loggear un usuario", async function(){
        const user={
            email:"marge.s@gmail.com",
            password:"1234"
        }

        const response= await requester.post("/api/user/login").send(user)
        const cookie= response.headers[`set-cookie`][0]
        const cookieName= cookie.split("=")[0]
        const cookieValue= cookie.split("=")[1]

        cookieInfo={
            cookieName,
            cookieValue
        }

        expect(response.status).to.equal(200)
        expect(cookieName).to.be.equal("currentUser")
    })
})