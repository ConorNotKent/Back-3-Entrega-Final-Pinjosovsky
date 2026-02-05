const mongoose=require("mongoose")

const User= new mongoose.Schema({
    first_name:{
        type:String,
        required: true
    },
    last_name:{
        type:String,
        required: true
    },
    email:{
        type:String,
        required: true,
        unique:true
    },
    password:{
        type:String,
        required: true
    },
    role:{
        type:String,
        required: true,
        default:"user"
    },
    pets:{
        type:[
            {_id:{
                    type:mongoose.SchemaTypes.ObjectId,
                    ref:"Pet"
                }
            }
        ],
        default:[]
    }
})

const userModel= mongoose.model("User", User)

module.exports=userModel