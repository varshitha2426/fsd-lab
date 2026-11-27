import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import fs from 'fs';
const app=express();
//third party middleware
app.use(cors());
app.use(morgan('dev'));
//built in
app.use(express.json());
app.use(express.urlencoded({extended:true}));
//logger custom middleware
const logger=(req,res,next)=>{
    const start=Date.now();
    res.on('finish',()=>{
        const duration=Date.now()-start;
        const log=`${req.method} ${req.url} ${res.statusCode} - ${duration}ms\n`;
        fs.appendFile('./server.log',log,(error)=>{
            if(error){
                console.error("failed to write to log file:",error);
            }
        });
    });
    next();
};
app.use(logger);
//validation mw
const validate=(req,res,next)=>{
    if(!req.body){
        const err=new Error("patient details missing");
        err.statusCode=400;
        throw err;
    }
    const {name,ward,gender}=req.body;
    if(!name || !gender || !ward){
        const err=new Error("patients details missing");
        err.statusCode=400;
        throw err;
    }
    next();
};
//create
app.post("/api/v1/patients",validate,(req,res)=>{
    res.status(200).send("Patient record created successfully");
});
//read
app.get("/api/v1/patients",(req,res)=>{
    res.status(200).send("Patients records fetched successfully");
});
//read by id
app.get("/api/v1/patients/:id",(req,res)=>{
    const id=req.params.id;
    res.status(200).send(`Patient with ${id} record fetched successfully`);
});
//read all or read by query
app.get("/api/v1/patients",(req,res)=>{
    const ward=req.query.ward;
    if(ward){
        res.status(200).send(`patients records in ward ${ward} fetched successfully`);
    }else{
        res.status(200).send("all patients records fetched successfully");
    }
});
//update
app.put("/api/v1/patients/:id",(req,res)=>{
    const id=req.params.id;
    res.status(200).send(`patient with ${id} record updated successfully`);
});
//delete
app.delete("/api/v1/patients/:id",(req,res)=>{
    const id=req.params.id;
    res.status(200).send(`patient with ${id} record deleted successfully`);
});
//404 mw
app.use((req,res)=>{
    res.status(404).send("Resource not found");
});
//error handling mw
app.use((err,req,res,next)=>{
    const status=err.statusCode || 500;
    const message=err.message || "Internal server error";
    res.status(status).send(message);
});
const PORT=6001;
app.listen(PORT,()=>{
    console.log(`server running at http://localhost:${PORT}`);
});