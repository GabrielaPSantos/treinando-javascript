// media de notas escolar

notas(2,2)

function notas(n1, n2) {
    const passou = 6
    const reprovou = 2
    const refazer = 5
    let media = (n1 + n2) / 2
    if (media >= passou ) {
        console.log('Parabens você passou, sua nota foi:', media)
    } else if ( media <= reprovou) {
        console.log('Sinto muito você reprovou, sua nota foi:', media)
    } else {
        console.log('Você ainda pode tentar denovo, sua nota foi:', media)
    }
}
