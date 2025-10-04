import express from 'express'

const app = express()

let port = 6000

let allUsers = []

app.use(express.json())


// Data Post 
app.post('/users', (req, res)=>{
    allUsers.push({...req.body, id: Date.now()})
    res.send("Data Send Successfuly")
})

// Data Get or Print
app.get('/users', (req, res)=>{
    res.send(allUsers)
})

// Data Delete
app.delete('/users/:id',(req, res)=>{
    const {id} = req.params
    
    allUsers = allUsers.filter(user => user.id != id)
    
    res.send("Delete Successfuly")
})

// Data Patch or Edit
app.patch('/users/:id', (req, res) => {
    const { id } = req.params
    
    const UpdateUser = allUsers.find(data =>{
        return data.id == id
    })
    
    Object.assign(UpdateUser, {...req.body})
    
    res.send("Update Successfully")
})



app.get('/',(req,res)=>{
    res.send("working")
})


app.listen(port, ()=>{
    console.log("server is running")
})