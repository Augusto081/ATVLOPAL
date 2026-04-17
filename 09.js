const prompt = require('prompt-sync')()

    const numero = parseInt(prompt("Qual numero quer a tabuada? "))
    for (let contador = 0; contador <= 10; contador++){
        console.log (`${numero} x ${contador} = ${numero * contador}`)
    }
       