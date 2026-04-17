const prompt = require('prompt-sync')()

    const salario = parseInt(prompt("Qual seu salario mensal? "))
    const resultado = (salario * 1.15)
        console.log (`O resultado com o aumento de 15% é ${
            resultado
            .toFixed(2)
        }`)