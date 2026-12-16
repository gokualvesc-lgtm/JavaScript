window.alert() //mandar alerta no navegador
window.confirm() // Confirmar no navegador
window.prompt() // Prompt no navegador
length // Tamanho da string
s = "b"
s.toUpperCase() // String para Upper
s.toLowerCase() // String para Lower
var nome = window.prompt("bbb") // Guardar um prompt em Variavel
window.alert(`aaa ${nome} !`) // Concatenação com crase

var n1 = Number.parseFloat(window.prompt("Numero: ")) //Converter String Para Number Float
var n2 = Number.parseFloat(window.prompt("Number:"))
Number() // O Computador identifica o numero e converte automatico
        
const resultado = n1 + n2 // Soma em variavel
window.alert(` Resultado: ${resultado} `) // Concatenação

const name = window.prompt("Nome") // Prompt guardado em variavel
document.getElementById("nome") // Elemento do Html pego no Document
document.write(name) // Escrever algo no HTML

n1 = 5.5
n1.toFixed(2) // 2 casa decimais 

n1.toFixed(2).replace('.', ',') // Trocar o . para ,

n1.toLocaleString('pt-BR', {style: 'currency', 'currency': 'BRL'}) // Fazer a conversão do INT para o Dinheiro do Pais
