//mongoose loading
const mongoose=require("mongoose")

const MedicineSchema=mongoose.Schema({

         "medicine_id":{
             type:String,
             required:[true,'medicine id is reqired']
        },

        "medicine_name":{
            type:String,
            required:[true,'medicine is required']
        },
        "medicine_comp":{
            type:String,
            required:[true,'medicine composition is required']
        },
        "medicine_price":{
            type:Number,
            required:[true,'medicine price is required']

        },
        "used_for":{
            type:String,
            required:[true,'meddicine desc is required']
        }


})

module.exports=mongoose.model("MedicineModel",MedicineSchema,"medicines");

