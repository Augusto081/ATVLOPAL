const prompt = require('prompt-sync')()

// notas
    const nota = parseFloat(prompt("Qual sua primeira nota? "))
    const nota2 = parseFloat(prompt("Qual sua segunda nota? "))
    const final = ((nota + nota2) / 2)
        console.log (`sua media é ${
            final
        } `)