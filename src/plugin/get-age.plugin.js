// const getAgePlugin = require('get-age')

const getAge = (birthdate) => {
    if(!birthdate) throw new Error('User Age is required')

    // return getAgePlugin(birthdate)
    return new Date().getFullYear() - new Date(birthdate).getFullYear()
}

module.exports = {
    getAge: getAge,
}

// PATTER ADAPTER (PATRON ADAPTADOR)