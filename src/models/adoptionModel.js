const mongoose=require("mongoose")

const Adoption= new mongoose.Schema({
    owner:{
        type:mongoose.SchemaTypes.ObjectId, ref:"User"
    },
    pet:{
        type:mongoose.SchemaTypes.ObjectId, ref:"Pet"
    }
})

const adoptionModel= mongoose.model("Adoption", Adoption)

module.exports= adoptionModel