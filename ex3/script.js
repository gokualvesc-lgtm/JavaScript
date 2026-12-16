function calcular() {
    const data = new Date()
    const ano = data.getFullYear()

    let anoNasc = document.getElementById("an1")
    let numberNasc = Number(anoNasc.value)

    if (numberNasc < ano && numberNasc !== 0) {
        let idade = ano - numberNasc

        let res = document.querySelector("div#res")

        var fsex = document.getElementsByName("radsex")

        let cor = ""

        var img = document.createElement("img")
        img.setAttribute("src", "")
        img.setAttribute("id", "img1")
        img.setAttribute("width", "200px")
        img.setAttribute("height", "200px")

        if (fsex[0].checked) {
            cor = "Preto"
            img.setAttribute("src", "negro.jpg")
        } else {
            cor = "Branco"
            img.setAttribute("src", "branco.jpg")
        }

        res.style.textAlign = "center"
        res.innerHTML = `<p> Detectado <strong>${cor}</strong> com  <strong> ${idade} </strong> anos. </p>`
        res.appendChild(img)

    } else {
        window.alert("[ERRO] Verifique novamente os dados abaixo!")
        anoNasc.value = 0
    }


}