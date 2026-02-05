// const { v4: uuidv4 } = require('uuid');


const getUUDI = () => {
    // return uuidv4()
    return new Date().getTime()
}


module.exports = {
    getUUDI: getUUDI,
}

// PATTER ADAPTER (PATRON ADAPTADOR)