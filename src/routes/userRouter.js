const express= require("express")
const router=express.Router()
const passport=require("passport")
require("../config/passport.config")
const {userLogged}=require("../middlewares/userLogged")

const userDao=require("../dao/userDao")
const userService=require("../service/userService")
const userController=require("../controllers/userController")

const UserDao=new userDao()
const UserService= new userService(UserDao)
const UserController= new userController(UserService)



router.get("/", UserController.getAllUsers)
router.get("/current", passport.authenticate("jwt", {session: false}), UserController.getCurrentUser)
router.get("/:id", UserController.getUserbyId)
router.post("/", UserController.addNewUser)
router.put("/:id", UserController.updateUser)
router.delete("/:id", UserController.deleteUser)
router.post("/login",userLogged, passport.authenticate("login", {session: false}), UserController.loginUser)


module.exports=router

