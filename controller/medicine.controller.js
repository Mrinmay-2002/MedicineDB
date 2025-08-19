const medicineModel = require("../model/medicine.model")
const MedicineModel=require("../model/medicine.model")


const getMedicine=async(req,res)=>{
    try{
        const medObj=await medicineModel.find()
        if(!medObj){
              res.status(403).json(error)
        }else{
        res.status(200).json(medObj)
    }
    }catch(error){
         res.status(403).json(error)
    }
}



const AddMedicine=async(req,res)=>{
    try{
            const medObj=await medicineModel.create({
        "medicine_id":Math.floor(Math.random()*9999)+"-"+Date.now(),
        "medicine_name":req.body.mname,
        "medicine_comp":req.body.mcomp,
        "medicine_price":req.body.mprice,
        "used_for":req.body.mdesc
    })
    if(!medObj){
        res.status(403).json(error)
    }else{
        res.status(200).json({"message":"one medicine has been succesfully added"})
    }

    }catch(error){
        res.status(403).json(error)
    }

}

const updateMedicine=async(req,res)=>{
    try{
            const medObj=await medicineModel.updateOne({"medicine_id":req.params.mid},
        {$set:{"medicine_name":req.body.mname,
            "medicine_comp":req.body.mcomp,
            "medicine_price":req.body.mprice, 
            "used_for":req.body.mdesc
        }})
        if(!medObj){
            res.status(403).json(error)
        }else{
            res.status(200).json({"message":"one medicine has been succesfully updated"})
        }

    }catch(error){
        res.status(403).json(error)
    }        
}

const deleteMedicine=async(req,res)=>{
    try{
            const medObj=await medicineModel.deleteOne({"medicine_id":req.params.mid})
    if(!medObj){
         res.status(403).json(error)
    }else{
            res.status(200).json({"message":"one medicine has been succesfully deleted"})
        }

    }catch(error){
        res.status(403).json(error)
    }

}





module.exports={
    AddMedicine,
    updateMedicine,
    deleteMedicine,
    getMedicine
}