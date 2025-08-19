//loading the express
const express=require("express")
//loading the cors
const cors=require("cors")
const env =require("dotenv").config()
const host=process.env.HOST 
const port=process.env.PORT

//loading the dbconnsction
const dbonnect=require("./database/db")
//creating the instance of express
const app=express();

//loading the router
const MedicineRouter=require("./routes/medicine.routes")

app.use(express.urlencoded({extended:true}));
app.use(express.json());




app.get("/",(req,res)=>{
    res.send("welcome to express + mongoDB")
})

app.use("/api/medicines",MedicineRouter)


app.listen(port,host,()=>{
    console.log(`express server has started at http://${host}:${port}/`)
})