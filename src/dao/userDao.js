const userModel = require("../models/userModel")
const User=require("../models/userModel")
const {createHash,isPasswordValid}=require("../utils/utils")

class userDao{
    async getAllUsers(){
        try {
            const users= await User.find()
            return users
        } catch (error) {
            throw new Error("No se pudo acceder a los usuarios")
        }
    }

    async findUserbyEmail(email){
        try {
            const user= await User.findOne({email})
            return user
        } catch (error) {
            throw new Error("No se pudo encontrar este usuario por email")
        }
    }

    async getUserbyId(id){
        try {
            const user= await User.findById(id)
            if(!user){
                throw new Error("Este id no existe")
            }
            return user
        } catch (error) {
            throw new Error("No se pudo encontrar este usuario")
        }
    }

    async addNewUser(info){
        try {
            const bcryptedInfo={...info, password: createHash(info.password)}
            const newUser= await User.create(bcryptedInfo)
            return newUser
        } catch (error) {
            throw new Error("No se pudo agregar el nuevo usuario")
        }
    }

    async updateUser(id, infoUpdate){
        try {
            const user= await User.findByIdAndUpdate(id, infoUpdate, {new: true})
            return user
        } catch (error) {
            throw new Error("No se pudo actualizar el usuario")
        }
    }

    async deleteUser(id){
        try {
            await User.findByIdAndDelete(id)
            const users= await User.find()
            return users
        } catch (error) {
            throw new Error("No se pudo eliminar el usuario")
        }
    }

    async loginUser(username, password){
        try {
            const user= await userModel.findOne({email: username})
            return user
        } catch (error) {
            throw new Error("No se pudo loggear")
        }
    }

    async getCurrentUser(id){
        try {
            const user= await userModel.findById(id)
            const infoFiltrada={
                name: `${user.first_name} ${user.last_name}`,
                email: user.email,
                role: user.role
            }
            return infoFiltrada
        } catch (error) {
            throw new Error("No hay ningun usuario loggeado")
        }
    }
}

module.exports=userDao