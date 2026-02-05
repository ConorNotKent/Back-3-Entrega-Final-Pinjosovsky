const adoptionDao=require("../dao/adoptionDao")
const petDao = require("../dao/petDao")
const userDao = require("../dao/userDao")

class adoptionService{
    constructor(adoptionDao, petDao, userDao){
        this.adoptionDao=adoptionDao
        this.petDao=petDao
        this.userDao=userDao
    }

    async getAllAdoptions(){
        const adoptions= await this.adoptionDao.getAllAdoptions()
        return adoptions
    }

    async getAdoptionbyId(id){
        const adoption= await this.adoptionDao.getAdoptionbyId(id)
        return adoption
    }

    async addAdoption(idP, idU){

        if(!idU || !idP){
            throw new Error("Falta Id para completar la adopcion")
        }
        const user= await this.userDao.getUserbyId(idU)
        const pet= await this.petDao.getPetbyId(idP)

        if(!user || !pet){
            throw new Error("Pet o user no encontrado")
        }

        if(pet.adopted){
            throw new Error("Esta mascota ya fue adoptada")
        }

        const adoption= await this.adoptionDao.addAdoption(idP, idU)
        return adoption
    }
}

module.exports=adoptionService