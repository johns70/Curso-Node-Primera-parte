console.log('Inicio de programa');

setTimeout( () => {
    console.log('Primer Timeout');
}, 3000 );


setTimeout( () => {
    console.log('Segundo Timeout');
}, 1 );


setTimeout( () => {
    console.log('Tercer Timeout');
}, 0 );

moreWork()

console.log('Fin de programa');

function moreWork(){
    console.log("Trabajo")
}