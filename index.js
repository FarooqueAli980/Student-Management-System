import express from "express";
import { MongoClient } from "mongodb";
import { ObjectId } from "mongodb";


const app = express();
const dbName = "school";
const url = "mongodb://127.0.0.1:27017";   // 👈 localhost ki jagah ye use karo

const client = new MongoClient(url);

app.set("view engine","ejs");
app.use(express.urlencoded({extended:true}));

// ✅ connect only once
await client.connect();
console.log("MongoDB Connected ✅");

const db = client.db(dbName);
const collection = db.collection("students");

// GET
app.get("/", async (req,res)=>{
    const student = await collection.find().toArray();
    res.render("students",{student});
});

// POST
app.post("/", async (req,res)=>{

    console.log("BODY DATA 👉", req.body);

    await collection.insertOne({
        sno:req.body.sno,
        name:req.body.name,
        fathername:req.body.fathername,
        class:req.body.class,
        age:req.body.age,
        email:req.body.email,
        coures:req.body.coures,
        firstmonthfee:req.body.firstmonthfee
    });

    console.log("DATA INSERTED ✅");

    res.redirect("/");
});
app.post("/delete/:id", async (req,res)=>{

await collection.deleteOne({
    _id:new ObjectId(req.params.id)
});

res.redirect("/");

});

app.get("/edit/:id", async (req,res)=>{

const student = await collection.findOne({
    _id:new ObjectId(req.params.id)
});

res.render("edit",{student});

});

app.post("/update/:id", async (req,res)=>{

await collection.updateOne(
{ _id:new ObjectId(req.params.id) },
{
$set:{
sno:req.body.sno,
name:req.body.name,
fathername:req.body.fathername,
class:req.body.class,
age:req.body.age,
email:req.body.email,
coures:req.body.coures,
firstmonthfee:req.body.firstmonthfee
}
});

res.redirect("/");

});


app.listen(3200,()=>{
    console.log("Server running on 3200 🚀");
});
