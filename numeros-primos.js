// Criar função para mostrar os numeros primos



//Primos
// ( divisivel por 1 e ele mesmo )
// 10 - 1,2,5,10
// 11 - 1, 11

exibirNumerosPrimos(10)

function exibirNumerosPrimos(limite) {
    for (let numero = 2; numero <= limite; numero++) {
        if (numeroPrimo(numero)) console.log(numero)
    }
}

function numeroPrimo(numero) {
    for (let divisor = 2; divisor < numero; divisor++) {
        if (numero % divisor === 0) {
            return false
        }
    }
    return true
}