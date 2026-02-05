const mongoose=require("mongoose")

const Pet= new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    specie:{
        type:String,
        required:true
    },
    birthDate:Date,
    adopted:{
        type:Boolean,
        default:false
    },
    owner:{
        type:mongoose.SchemaTypes.ObjectId, ref:"User",
        default:null
    }
})

const petModel= mongoose.model("Pet", Pet)

module.exports=petModel