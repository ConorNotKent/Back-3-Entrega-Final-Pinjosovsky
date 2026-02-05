const userDao=require("../dao/userDao")
const {isPasswordValid}=require("../utils/utils")

class userService{
    constructor(userDao){
        this.userDao=userDao
    }

    async getAllUsers(){
        const users= await this.userDao.getAllUsers()
        return users
    }

    async getUserbyId(id){
        if(!id){
            throw new Error("Falta el Id para empezar la busqueda")
        }

        const user= await this.userDao.getUserbyId(id)
        return user
    }

    async addNewUser(info){
        if(!info){
            throw new Error("No has incluido la informacion para generar un nuevo usuario")
        }

        const listaInfo=["first_name", "last_name", "email","password"]
        const listaFiltrada= listaInfo.filter((type)=> !Object.keys(info).includes(type))

        if(listaFiltrada.length>0){
            throw new Error(`Falta informacion: ${listaFiltrada}`)
        }

        const existe= await this.userDao.findUserbyEmail(info.email)

        if(existe){
            throw new Error("Usuario ya registrado")
        }

        const newUser= await this.userDao.addNewUser(info)
        return newUser
    }

    async updateUser(id, infoUpdate){
        const existeUser= await this.userDao.getUserbyId(id)

        if(!existeUser){
            throw new Error("No existe este usuario")
        }

        if(!id || !infoUpdate){
            throw new Error("Falta informacion para actualizar el usuario")
        }

        if(infoUpdate._id){
            throw new Error("No se puede actualizar el ID")
        }

        const listaInfo=["first_name", "last_name", "email","password"]
        Object.keys(infoUpdate).forEach((type)=>{
            if(!listaInfo.includes(type)){
                throw new Error("No esta la caracteristica que desea modificar")
            }
        })
        // Ver si necesito hacer lo del filtro de los types en caso de que me deje agregar
        // cualquier cosa

        const user= await this.userDao.updateUser(id, infoUpdate)
        return user
    }

    async deleteUser(id){
        const existeUser= await this.userDao.getUserbyId(id)

        if(!existeUser){
            throw new Error("No existe este usuario")
        }
        if(!id){
            throw new Error("Falta el Id para eliminar usuario")
        }

        const user= await this.userDao.deleteUser(id)
        return user
    }

    async loginUser(username, password){
        if(!username || !password){
            throw new Error("Falta informacion para loggearse")
        }
        const user= await this.userDao.loginUser(username, password)

        if(!user){
            throw new Error("No hay ningun usuario con ese email")
        }

        const valid= await isPasswordValid(user, password)

        if(!valid){
            throw new Error("Password no valido")
        }
        return user
    }

    async getCurrentUser(id){
        if(!id){
            throw new Error("No se pudo obtener el id")
        }

        const existe= await this.userDao.getUserbyId(id)

        if(!existe){
            throw new Error("Este id no existe")
        }

        const user= await this.userDao.getCurrentUser(id)
        return user
    }
}

module.exports=userService