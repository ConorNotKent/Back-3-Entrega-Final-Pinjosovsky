const adoptionService=require("../service/adoptionService")

class adoptionController{
    constructor(adoptionService){
        this.adoptionService= adoptionService
    }

    getAllAdoptions= async (req,res)=>{
        try {
            const adoptions= await this.adoptionService.getAllAdoptions()
            res.send({status:"success",payload:adoptions})
        } catch (error) {
            res.status(404).json({error: error.message})
        }
    }

    getAdoptionbyId=async(req,res)=>{
        try {
            const {id}=req.params
            const adoption= await this.adoptionService.getAdoptionbyId(id)
            res.send({status:"success",payload:adoption})
        } catch (error) {
            res.status(404).json({error: error.message})
        }
    }

    addAdoption=async(req,res)=>{
        try {
            const {idP}=req.params
            const {idU}=req.params
            const adoption= await this.adoptionService.addAdoption(idP, idU)
            res.send({status:"success",payload:adoption})
        } catch (error) {
            res.status(404).json({error: error.message})
        }
    }
}

module.exports=adoptionController