const fs = require("fs")

const content = fs.readFileSync("./01-fundamentos/README.md", "utf-8")

const wordCount = content.split(" ").indexOf("React")


// const reactWord = content.match(/react/gi ?? [])
// fs.writeFileSync("Coincidencias-REACT.txt", JSON.stringify(reactWord))

console.log(wordCount)