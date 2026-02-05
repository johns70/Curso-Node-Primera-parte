// .then(() => { throw new Error("Error al intentar acceder") }) --> aqui arrow funtio return implicito tiene que devolver
            // algun valor o dato eso es una Una expresión (expression, 2+1, true,"sdasdas", etc) es algo que produce un valor y se puede devolver o usar dentro de otra cosa. y el throw new Error es una => sentencia (statement) es una instrucción completa que hace algo, puede ser una o varias líneas(throw, if, for, console.log(),etc) y no retornan nada recuerda para devolver valor directamente es una exprecio ( x => console.log(x) ) y 
            // para una sentecia las {} x => { return x.id === id }.

const getPokemonById = (id) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`

    return fetch(url)
        .then(response => response.json())
        .then(() => { throw new Error() })
        .then(pokemon => pokemon.name)
}

module.exports = getPokemonById