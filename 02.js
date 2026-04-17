const prompt = require('prompt-sync')()

    const idade = parseInt(prompt("Digite sua idade "))
    const conversao = (idade * 365)
        console.log (`Dias: ${
            conversao
        }`)