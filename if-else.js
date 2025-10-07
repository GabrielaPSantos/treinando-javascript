
function cumprimento (hour) { 
  if ( hour >= 6 && hour < 12 ) {
    return 'Bom dia'
   } else if ( hour < 18 ) {
    return 'Boa tarde'
  } else {
    return 'Boa noite'
  }
}

console.log(cumprimento(17))