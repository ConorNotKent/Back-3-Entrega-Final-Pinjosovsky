const express=require("express")
const mongoose=require("mongoose")
const passport=require("passport")
const config=require("./src/config/config.js")
const cookieParser= require("cookie-parser")
const swaggerJsdoc=require("swagger-jsdoc")
const swaggerUi=require("swagger-ui-express")



const app=express()

app.use(passport.initialize())
const {initializePassport}=require("./src/config/passport.config.js")
initializePassport()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

const userRouter=require("./src/routes/userRouter")
const petRouter=require("./src/routes/petRouter")
const adoptionRouter=require("./src/routes/adoptionRouter")


mongoose.connect(config.MongoCon)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err))




const swaggerOptions={
  definition:{
    opeapi:`3.0.4`,
    info:{
    title: "Documentacion de API AdoptMe",
    description:"API con users, pets y adoptions"
    }
  },
  apis:[`${__dirname},/docs/user.yaml`]
}



const specs=swaggerJsdoc(swaggerOptions)
app.use("/apidocs", swaggerUi.serve,swaggerUi.setup(specs))

app.use("/api/user", userRouter)
app.use("/api/pet", petRouter)
app.use("/api/adoption", adoptionRouter)


app.listen(config.PORT, '0.0.0.0', () => {
  console.log('Servidor escuchando en puerto 8080');
});



