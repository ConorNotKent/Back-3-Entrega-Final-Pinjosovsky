const express= require("express")
const router=express.Router()

const petDao=require("../dao/petDao")
const petService=require("../service/petService")
const petController=require("../controllers/petController")

const PetDao=new petDao()
const PetService= new petService(PetDao)
const PetController= new petController(PetService)

router.get("/", PetController.getAllPets)
router.get("/:id", PetController.getPetbyId)
router.post("/", PetController.addNewPet)
router.put("/:id", PetController.updatePet)
router.delete("/:id", PetController.deletePet)

module.exports=router