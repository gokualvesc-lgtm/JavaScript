var agora = new Date()
var day = agora.getDay()

switch (day) {
    case 0:
        console.log("Domingo")
        break
    case 1:
        console.log("Segunda")
        break
    case 2:
        console.log("Terça Feira")
        break
    case 3:
        console.log("Quarta Feira")
        break
    case 4:
        console.log("Quinta Feira")
        break
    case 5:
        console.log("Sexta")
        break

    case 6:
        console.log("Sabado")
        break

    default:
        console.log("Dia invalido ")
        break

}