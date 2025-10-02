import express from 'express'
import { PrismaClient } from './generated/prisma/index.js'
import cors from 'cors'


const prisma = new PrismaClient()
const app = express()
app.use(express.json())
app.use(cors())

// Create a new user

app.post('/usuarios', async (req, res) => {

    await prisma.user.create({
        data: {
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        }
    })

    res.status(201).json(req.body)
    console.log('Usuario criado com sucesso')
})

// Get all users or filter by query parameters

app.get('/usuarios', async (req, res) => {

    let users = []

    if(req.query){
        users = await prisma.user.findMany( 
            { where: { 
                name: req.query.name,
                email: req.query.email,
                age: req.query.age  
            } } )
    }
    else {
        users = await prisma.user.findMany()
    }

    res.status(200).json(users)
    console.log('Lista de usuarios retornada com sucesso')
})

// Update a user by ID

app.put('/usuarios/:id', async (req, res) => {

    await prisma.user.update({
        where: { id: req.params.id },

        data: {
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        }
    })

    res.status(200).json(req.body)
    console.log('Usuario atualizado com sucesso')
})

// Delete a user by ID

app.delete('/usuarios/:id', async (req, res) => {

    await prisma.user.delete({
        where: { id: req.params.id }
    })

    res.status(204).send('Usuario excluído com sucesso')
    console.log('Usuario excluído com sucesso')

})

// Start the server

app.listen(3003, () => {
    console.log('Servidor executando na porta 3003')
})