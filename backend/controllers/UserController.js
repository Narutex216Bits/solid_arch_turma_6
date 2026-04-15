const User = require('../models/User')
const bcrypt = require('bcrypt')

module.exports = class UserController {
    static async register(req, res) {
        const { name, email, phone, password, confirmpassword } = req.body
    
        if(!name){
            res.status(422).json({ message: 'Nome é obrigatório'})
            return
        }
        if(!email){
            res.status(422).json({ message: 'Email é obrigatório'})
            return
        }
        if(!phone){
            res.status(422).json({ message: 'Telefone é obrigatório'})
            return
        }
        if(!password){
            res.status(422).json({ message: 'Senha é obrigatório'})
            return
        }
        if(!confirmpassword){
            res.status(422).json({ message: 'Confirmação de Senha é obrigatório'})
            return
        }

        const userExists = await User.findOne({email:email})

        if (userExists){
            res.status(422).json({message: 'O usuário já existe em nossos registros'})
            return
        }

        const salt = await bcrypt.genSalt(12)
        const passwordhash = await bcrypt.hash(password, salt)

        const user = new User({
            name,
            email,
            phone,
            password: passwordhash,
        })

        try{
            const newUser = await user.save()
            res.status(201).json({nessage: 'Usuário criado no Get Pet.',
                newUser
        })
        } catch (error) {
            res.status(503).json({ message: error})
        }
    }
}