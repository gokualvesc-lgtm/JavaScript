function carregar() {
    var msg = document.getElementById("msg")
    var img = document.getElementById("imagem")

    var data = new Date()
    var hora = data.getHours()

    msg.innerHTML = `Agora são ${hora} Horas`

    if (hora >= 0 && hora < 12){
        img.src = "fotomanha.jpg"
        document.body.style.background = "yellow"

    }else if (hora > 12 && hora < 18) {
        img.src = "fototarde.jpg"
        document.body.style.background = "red"

    }else {
        img.src = "fotonoite.jpg"
        document.body.style.background = "black"
    }

}



