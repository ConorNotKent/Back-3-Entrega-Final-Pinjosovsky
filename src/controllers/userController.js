const jwt=require("jsonwebtoken")
const config=require("../config/config")

class userController{
    constructor(userService){
        this.userService=userService
    }

    getAllUsers=async(req,res)=>{
        try {
            const users= await this.userService.getAllUsers()
            res.send({status:"success",payload:users})
        } catch (error) {
            res.status(404).json({error: error.message})
        }
    }

    getUserbyId=async(req,res)=>{
        try {
            const {id}=req.params
            const user= await this.userService.getUserbyId(id)
            res.send({status:"success",payload:user})
        } catch (error) {
            res.status(404).json({error: error.message})
        }
    }
    addNewUser=async(req,res)=>{
        try {
            const user= await this.userService.addNewUser(req.body)
            res.send({status:"success",payload:user})
        } catch (error) {
            res.status(404).json({error: error.message})
        }
    }

    updateUser=async(req,res)=>{
        try {
            const {id}=req.params
            const user= await this.userService.updateUser(id, req.body)
            res.send({status:"success",payload:user})
        } catch (error) {
            res.status(404).json({error: error.message})
        }
    }

    deleteUser=async(req,res)=>{
        try {
            const {id}=req.params
            const users= await this.userService.deleteUser(id)
            res.send({status:"success",payload:users})
        } catch (error) {
            res.status(404).json({error: error.message})
        }
    }

    loginUser=async(req,res)=>{
        try {
            let user=req.user
            const token=jwt.sign({
                _id: user._id,
                name: `${user.first_name} ${user.last_name}`,
                role: user.role,
                email:user.email
                }, config.JWTpassword, {expiresIn:"1h"})
            res.cookie("currentUser", token,  {httpOnly: true, sameSite:"strict"})
            return res.status(200).send("Usuario loggeado")
        } catch (error) {
            res.status(404).send("No se pudo loggear")
        }
    }

    getCurrentUser=async(req,res)=>{
        try {
            console.log("Entre al controller")
            const user=req.user
            const id=user._id
            const current= await this.userService.getCurrentUser(id)
            return res.send({status:"success",payload:current})
        } catch (error) {
            res.status(404).json({error: error.message})
        }
    }
}

module.exports=userController