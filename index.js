const express = require('express')
const app = express()

const cors = require("cors");

const port = process.env.PORT || 8000

app.use(cors())
app.use(express.json())

app.get('/',(req,res)=>{
  res.send('Hello from users world')
})

app.get('/user',(req,res)=>{
  res.send('Hello users')
})

app.post('/products',(req,res)=>{
  console.log('New post created', req.body)

  const newProduct = req.body
  newProduct._id = products.length + 1
  products.push(newProduct)

  res.send({success: true, data: newProduct, messege:'Post method is working'});
})

const products = [
  { _id: 1, product_name: "Fridg", quantity: 5, price: 40000 * 5 },
  { _id: 2, product_name: "Washing mechine", quantity: 3, price: 30000 * 3 },
  { _id: 3, product_name: "Micro oven", quantity: 10, price: 15000 * 10 },
  { _id: 4, product_name: "Oven", quantity: 15, price: 8000 * 15 },
  { _id: 5, product_name: "Blender", quantity: 30, price: 7000 * 30 },
];

app.get('/products',(req,res)=>{
  res.send(products)
})

app.listen(port, ()=>{
  console.log(`Server running on port ${port}`)
})