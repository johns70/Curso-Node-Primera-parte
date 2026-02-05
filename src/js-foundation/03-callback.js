// const { emailTemplate } = require("./js-foundation/01-template.js")
// require("./js-foundation/02-desectructuring")
// console.log(emailTemplate)
const users = [
    {
        id: 1,
        nombre: "John Doe"
    },
    {
        id: 2,
        nombre: "Margarita"
    }
]

const getUserById = (id, callback) => {
    const user = users.find( user => user.id === id )

    user 
        ? callback(null, user)
        : callback("USUARIO ID NOENCONTRADO")
}


module.exports = {
    // getUserById: getUserById
    getUserById
}