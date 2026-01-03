
// Nome,valor,estoque
const produto1Nome = "Camisa"
const produto1Preco = 15.99
let produto1Stock = 10

// Nome,valor,estoque
const produto2Nome = "Calças"
const produto2Preco = 29.99
let produto2Stock = 5


console.log(produto1Nome+"  €"+produto1Preco+" Estoque Máximo - "+produto1Stock)
console.log(produto2Nome+"  €"+produto2Preco+" Estoque Máximo - "+produto2Stock)

// Mudando valor da variavel
produto1Stock +=3
produto2Stock -=5


console.log(produto1Nome+"  €"+produto1Preco+" Estoque Máximo - "+produto1Stock)
console.log(produto2Nome+"  €"+produto2Preco+" Estoque Máximo - "+produto2Stock)
