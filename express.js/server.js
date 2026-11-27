import express from 'express';
const app=express();

//middleware to parse json request bodies
app.use(express.json());

const products=[];

//create a new product
app.post("/products",(req,res)=>{
    const newProduct=req.body;
    products.push(newProduct);
    res.status(201).json({message:"Product created successfully",data:newProduct});
});

//read all products
app.get("/products",(req,res)=>{
    res.status(200).json({message: "Products retrived successfully",data:products});
});

//read a single product by id
app.get("/products/:id",(req,res)=>{
    const productId=parseInt(req.params.id);
    const product=products.find((p)=>p.id===productId);
    if(product){
        res.status(200).json({message:"Product retrived successfully",data:product});
    }else{
        res.status(404).json({message:"Product not found"});
    }
});

//update a product by id
app.put("/products/:id",(req,res)=>{
    const productId=parseInt(req.params.id);
    const productIndex=products.findIndex((p)=>p.id===productId);
    if(productIndex!==-1){
        const updatedProduct={
           ...products[productIndex],
           ...req.body
        };
        products[productIndex]=updatedProduct;
        res.status(200).json({message:"Product updated successfully",data:updatedProduct});
    }else{
        res.status(404).json({message:"Product not found"});
    }
});

//delete a product by id
app.delete("/products/:id",(req,res)=>{
    const productId=parseInt(req.params.id);
    const productIndex=products.findIndex((p)=>p.id===productId);
    if(productIndex!==-1){
        const deletedProduct=products.splice(productIndex,1)[0];
        res.status(200).json({message:"Product deleted successfully",data:deletedProduct});
    }else{
        res.status(404).json({message:"Product not found"});
    }
});

app.listen(4000,()=>{
    console.log("server running at http://localhost:4000/products");
});