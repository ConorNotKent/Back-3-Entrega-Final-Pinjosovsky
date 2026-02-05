const Pet=require("../models/petModel")

class petDao{
    async getAllPets(){
        try {
            const pets= await Pet.find()
            return pets
        } catch (error) {
            throw new Error("No se pudo acceder a las mascotas")
        }
    }

    async getPetbyId(id){
        try {
            const pet= await Pet.findById(id)
            if(!pet){
                throw new Error("Este id no existe")
            }
            return pet
        } catch (error) {
            throw new Error("No se pudo encontrar esta mascota")
        }
    }

    async addNewPet(info){
        try {
            const newpet= await Pet.create(info)
            return newpet
        } catch (error) {
            throw new Error("No se pudo agregar la nueva mascota")
        }
    }

    async updatePet(id, infoUpdate){
        try {
            const pet= await Pet.findByIdAndUpdate(id, infoUpdate, {new: true})
            return pet
        } catch (error) {
            throw new Error("No se pudo actualizar la mascota")
        }
    }

    async deletePet(id){
        try {
            await Pet.findByIdAndDelete(id)
            const pets= await Pet.find()
            return pets
        } catch (error) {
            throw new Error("No se pudo eliminar la mascota")
        }
    }

    async deleteAllPets(){
        try {
            await Pet.deleteMany({})
        } catch (error) {
            throw new Error("No se pudo eliminar la mascota")
        }
    }
}

module.exports=petDao