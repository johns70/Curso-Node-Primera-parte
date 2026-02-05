const fs = require("fs")

const data = fs.readFileSync("./01-fundamentos/README.md","utf-8")

const newData = data.replace(/React/ig,"Angular")
fs.writeFileSync("README-Angular.md", newData)