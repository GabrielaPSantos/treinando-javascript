// Criar uma função que exibe a quantidade de * 
// que aquela linha possui

exibirAsteriscos(10)

function exibirAsteriscos(linhas) {
/* let padrao = 0
   for(let linha = 1; linha <= linhas; linhas++) {
    padrao += '*'
    console.log(padrao)
   }
*/

//loop nested = nest = ninho/aninhado

    for(let linha = 1; linha <= linhas; linha++) {
        let padrao = 0
        for (let i = 0; i < linha; i++) {
            padrao += '*'
        }
        console.log(padrao)
    }

}