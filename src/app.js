// const { getUserById } =  require('./js-foundation/03-callback')

// const id = 3

// getUserById(1, (error, user1) => {
//     if(error) throw new Error(error)
    
//         getUserById(2, (error, user2) => {
//             if(error) throw new Error(error)
        
//         console.log({ user1:user1, user2: user2 })

//     })
// })

// const { getAge, getUUDI } = require('../src/plugin')
// const { builMakePersone } = require('./js-foundation/04-factory.js')
// const makePerson = builMakePersone({ getAge, getUUDI })
// const obj = { name: 'John', birthdate: '1999-02-17' }
// const John = makePerson(obj)
// console.table(John)

const getPokemonById = require('./js-foundation/06-async.await')

getPokemonById(25)
    .then(pokemon => console.log(pokemon))
    .catch(error => console.log(error))
    .finally(() => console.log("finally...."))