import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Model from "./Connections/Db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const connectDB = async () =>{
    try {
        await mongoose.connect(process.env.MONGO_DB);
        console.log("Database Connected Successfully");
        
    } catch (error) {
        console.error(error);
    }
}

app.use(cors());
app.use(express.json());


app.get("/", async (req,res)=>{
    try {
        const data = await Model.find();
        res.json(data)
    } catch (error) {
        console.error(error);
    }
})


app.post("/add" , async (req,res)=>{
    try {
        const { text } = req.body;
         const data = await Model.create({
      text,
      contentRead: false,
    });
        res.send(data);
    } catch (error) {
        console.error(error);
    }
})

app.put("/update/:id" , async (req,res)=>{
    try {
    
        const { id } = req.params;

        const task = await Model.findById(id);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        const updated = await Model.findByIdAndUpdate(
      id,
      { contentRead: !task.contentRead },
      { returnDocument: "after" }
    );

    res.json(updated);
        
    } catch (error) {
        console.error(error);
    }
})


app.delete("/delete/:id" , async (req,res)=>{
    try {
        const {id} = req.params;
        const data = await Model.findByIdAndDelete(id)
        res.send(data);
    } catch (error) {
        console.error(error);
    }
})


connectDB().then(()=>{
    app.listen(PORT , ()=>{
    console.log(`Server Running from PORT ${PORT}`);
    
})
})


