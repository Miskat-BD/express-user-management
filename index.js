const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 8000;

// middleware
app.use(cors())
app.use(express.json())
app.get('/', (req, res) => {
    res.send("Hello from users World!")
})

const users = [
    { id: 1, name: 'jone', email: 'jone@gmail.com' },
    { id: 2, name: 'jim', email: 'jim@gmail.com' },
    { id: 3, name: 'joe', email: 'joe@gmail.com' }
]

app.get('/users', (req, res) => {
    res.send(users)
})
app.post('/users', (req, res) => {
    console.log("Data in the request", req.body);
    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser)
    res.send({ success: true, message: "Data is pass successfully", data: users });
})



app.get('/products', (req, res) => {
    res.send("Products are jumping up")
})

app.listen(port, () => {
    console.log(`server is running on ${port}`);
})