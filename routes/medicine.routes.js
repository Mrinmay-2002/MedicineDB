const express=require("express")

const MedicineRouter=express.Router();

const MedicineController=require("../controller/medicine.controller");
const medicineModel = require("../model/medicine.model");

MedicineRouter.post("/add",MedicineController.AddMedicine)

MedicineRouter.put("/update/:mid",MedicineController.updateMedicine)

MedicineRouter.get("/all",MedicineController.getMedicine)

MedicineRouter.delete("/delete/:mid",MedicineController.deleteMedicine)



module.exports=MedicineRouter;