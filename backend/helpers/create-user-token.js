const jet = require('jsonwebtoken')

const creatUserToken = async (User, rec, res) => {

    const token = jwt.sign({
        name: user.name,
        id:user._id
    }, 'fatec-turma6-a2026')
}

    res.status(201).json({
        message:"Você está autenticado",
        token:token,
        userId: user_id,
    })




module.exports = creatUserToken