const { http } = require('../plugin')

const getPokemonById = async(id) => {

    try {
        const url = `https://pokeapi.co/api/v2/pokemon/${id}/`
        const pokemon = await http.get(url)
        
        return pokemon
    } catch(error) {
        throw new Error(error)
    }
    
    

    // return fetch(url)
    //     .then(response => response.json())
    //     .then(() => { throw new Error() })
    //     .then(pokemon => pokemon.name)
}

module.exports = getPokemonById