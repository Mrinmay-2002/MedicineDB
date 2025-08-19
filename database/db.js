//mongoose loading
const mongoose=require("mongoose")

//db url
const url='mongodb+srv://Mrinmay:Mrinmay2002@cluster0.zc7ezzg.mongodb.net/medicineDB'
//connection to mongoDB

const dbonnect=async(req,res)=>{
    try{
    const con=await mongoose.connect(url)
if(!con){
    console.log("connection error")
}else{
    console.log("database connection successfull")
}

}catch(error){
    res.status(403).json(error)
}

}
 
module.exports=dbonnect();