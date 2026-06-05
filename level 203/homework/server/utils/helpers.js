const fs = require("fs");
const path = require("path")

const readFile = (relativePath) => {
    const fileName = path.join(__dirname, relativePath);
    return JSON.parse(fs.readFileSync(fileName, "utf-8"));
}

const writeFile = (data, relativePath) => {
    const fileName = path.join(__dirname, relativePath);
    fs.writeFileSync(fileName, JSON.stringify(data), "utf-8")
}

module.exports = { readFile, writeFile }