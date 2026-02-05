const petService=require("../service/petService")

class petController{
    constructor(petService){
        this.petService=petService
    }

    getAllPets=async(req,res)=>{
        try {
            const pets= await this.petService.getAllPets()
            res.send({status:"success",payload:pets})
        } catch (error) {
            res.status(404).json({error: error.message})
        }
    }

    getPetbyId=async(req,res)=>{
        try {
            const {id}=req.params
            const pet= await this.petService.getPetbyId(id)
            res.send({status:"success",payload:pet})
        } catch (error) {
            res.status(404).json({error: error.message})
        }
    }
    addNewPet=async(req,res)=>{
        try {
            const pet= await this.petService.addNewPet(req.body)
            res.send({status:"success",payload:pet})
        } catch (error) {
            res.status(404).json({error: error.message})
        }
    }

    updatePet=async(req,res)=>{
        try {
            const {id}=req.params
            const pet= await this.petService.updatePet(id, req.body)
            res.send({status:"success",payload:pet})
        } catch (error) {
            res.status(404).json({error: error.message})
        }
    }

    deletePet=async(req,res)=>{
        try {
            const {id}=req.params
            const pets= await this.petService.deletePet(id)
            res.send({status:"success",payload:pets})
        } catch (error) {
            res.status(404).json({error: error.message})
        }
    }
}

module.exports=petController