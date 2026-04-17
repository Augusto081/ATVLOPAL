const prompt = require('prompt-sync')()

    const ano = parseInt(prompt("Qual seu ano de nascimento? "))
        if (ano > 2007){
            console.log (`Você é menor de idade!`)
        }
        else (console.log (`Você é maior de idade! `))