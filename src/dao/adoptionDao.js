const adoptionModel=require("../models/adoptionModel")
const petModel=require("../models/petModel")
const userModel=require("../models/userModel")

class adoptionDao{
    async getAllAdoptions(){
        try {
            const adoptions= await adoptionModel.find()
            return adoptions
        } catch (error) {
            throw new Error("No se pudieron mostrar las adopciones")
        }

    }

    async getAdoptionbyId(id){
        try {
            const adoption= await adoptionModel.findById(id)
            return adoption
        } catch (error) {
            throw new Error("No se ha encontrado esa adopcion")
        }
    }

    async addAdoption(idP, idU){
        try {
            const adoption= await adoptionModel.create({owner: idU, pet: idP})
            const user= await userModel.findById(idU)
            const pet= await petModel.findById(idP)
            user.pets.push({_id:idP})
            pet.owner= idU
            pet.adopted= true
            await user.save()
            await pet.save()
            return adoption
        } catch (error) {
            throw new Error("No se ha podido generar la adopcion")
        }
    }
}

module.exports=adoptionDao