import express, { json } from 'express';
import Auth from '../middlewares/authmiddleware.js';
import Product from '../models/product.js';
const router=express.Router();



router.get('/',Auth,async(req,res)=>{
      try {
    const products = await Product.find(); // returns all products
    res.status(200).json(products);
  } catch (err) {
    console.error("Error fetching products:", err.message);
    res.status(500).json({ message: err.message });
  }
});

router.post('/',async(req,res)=>{
    console.log(req.body);
    const{name,description,images,price,discountPrice,stock,brand}=req.body;
    const image=JSON.parse(req.body.images);
    const product=new Product({
        name:name,
        description:description,
        images:image,
        price:price,
        discountPrice:discountPrice,
        stock:stock,
        brand:brand,
        // category:category
    });
    try{
        await product.save();
        res.status(200).json({message:"products added successfully"});

    }catch(err){
        console.log("error from product add :", err.message);
    }


});

router.get('/:id',async(req,res)=>{

});

router.patch('/:id',async(req,res)=>{

});

router.delete('/:id',async(req,res)=>{

});


export default router;
