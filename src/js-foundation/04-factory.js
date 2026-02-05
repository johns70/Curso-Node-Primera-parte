// const { getAge, getUUDI } = require('../plugin')

const builMakePersone = ({ getUUDI, getAge }) => {
    return ({ name, birthdate }) => {
    return {
        id: getUUDI(),
        name: name,
        birthdate: birthdate,
        age: getAge(birthdate)
    }
}
}


module.exports = {
    builMakePersone:builMakePersone,
}


// FACTORY FUNCTION
