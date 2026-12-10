
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({
    origin: '*'
}));

const products = [
    { id: 1, name: "Laptop", price: 120000 },
    { id: 2, name: "Mobile", price: 65000 },
    { id: 3, name: "Headphones", price: 5000 },
    { id: 4, name: "Keyboard", price: 3000 },
    { id: 5, name: "Mouse", price: 1500 }
];

app.get('/api/products', (req, res) => {
    res.status(200).json(products);
});

app.listen(3000, () => {
    console.log("SERVER IS RUNNING AT http://localhost:3000/api/products");
});
