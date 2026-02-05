const petDao=require("../dao/petDao")

class petService{
    constructor(petDao){
        this.petDao=petDao
    }

    async getAllPets(){
        const pets= await this.petDao.getAllPets()
        return pets
    }

    async getPetbyId(id){
        if(!id){
            throw new Error("Falta el Id para empezar la busqueda")
        }

        const pet= await this.petDao.getPetbyId(id)
        return pet
    }

    async addNewPet(info){
        if(!info){
            throw new Error("No has incluido la informacion para generar una nueva mascota")
        }

        const listaInfo=["name", "specie"]
        const listaFiltrada= listaInfo.filter((type)=> !Object.keys(info).includes(type))

        if(listaFiltrada.length>0){
            throw new Error(`Falta informacion: ${listaFiltrada}`)
        }

        const newPet= await this.petDao.addNewPet(info)
        return newPet
    }

    async updatePet(id, infoUpdate){
        const existePet= await this.petDao.getPetbyId(id)

        if(!existePet){
            throw new Error("No existe esta mascota")
        }
        if(infoUpdate._id){
            throw new Error("No se puede actualizar el ID")
        }
        if(!id || !infoUpdate){
            throw new Error("Falta informacion para actualizar la mascota")
        }

        const listaInfo=["name", "specie"]
        Object.keys(infoUpdate).forEach((type)=>{
            if(!listaInfo.includes(type)){
                throw new Error("No esta la caracteristica que desea modificar")
            }
        })

        const pet= await this.petDao.updatePet(id, infoUpdate)
        return pet
    }

    async deletePet(id){
        const existePet= await this.petDao.getPetbyId(id)

        if(!existePet){
            throw new Error("No existe esta mascota")
        }
        if(!id){
            throw new Error("Falta el Id para eliminar mascota")
        }

        const pet= await this.petDao.deletePet(id)
        return pet
    }
}

module.exports=petService