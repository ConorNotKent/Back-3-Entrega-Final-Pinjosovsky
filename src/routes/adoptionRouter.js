const express= require("express")
const router=express.Router()

const adoptionDao = require("../dao/adoptionDao")
const adoptionService = require("../service/adoptionService")
const adoptionController = require("../controllers/adoptionController")
const petDao = require("../dao/petDao")
const userDao = require("../dao/userDao")

const PetDao= new petDao()
const UserDao= new userDao()
const AdoptionDao=new adoptionDao()
const AdoptionService= new adoptionService(AdoptionDao, PetDao, UserDao)
const AdoptionController= new adoptionController(AdoptionService)

router.get("/", AdoptionController.getAllAdoptions)
router.get("/:id", AdoptionController.getAdoptionbyId)
router.post("/:idP/user/:idU", AdoptionController.addAdoption)

module.exports=router