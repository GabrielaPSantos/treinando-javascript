
const celular = {
    marcaCelular : 'ASUS', 
    tamanhoTela : {
        vertical : 555,
        horizontal: 75
    },
    capacidadedeBateria: 5000,
    ligar: function() {
        console.log("Fazendo ligação...")
    }
}

// Javascript Factory Function (Função de Fábrica)

// Ele encapsula a informação dentro de um metodo que cria o objeto

function criarCelular(marcaCelular, tamanhoTela, capacidadedeBateria) {
    return {
        marcaCelular,
        tamanhoTela,
        capacidadedeBateria,
        ligar() {
            console.log("Fazendo ligação...")
        }
    }
}

criarCelular('Zenfone',5.5,5000)