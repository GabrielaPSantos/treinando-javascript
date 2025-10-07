// Loop For..in

const pessoa = {
    nome: 'jonatan',
    idade: '19'
}

// key-value = chave-valor
// nome = key e jonatan = value

for(let chave in pessoa) {
    console.log(chave, pessoa.nome)
}



const cores = ['vermelho', 'azul', 'amarelo']

for (let indice in cores) {
    console.log(indice, cores[indice])
} 

// iteirar indice e itens 
