const lamp = document.getElementById("lamp")
const inter = document.getElementById("inter")

let ativa = false;

const trocar = () => {
    ativa = !ativa;

    console.log(ativa)

    document.body.style.background = ativa ? "radial-gradient(circle, white 8%, yellow 100%)" : "radial-gradient(circle, white 8%, black 100%)";
    lamp.setAttribute("src", ativa ? "assets/lamp_on.png" : "assets/lamp_off.png")
    lamp.setAttribute("alt", ativa ? "Lâmpada acesa" : "Lâmpada apagada")
    inter.setAttribute("src", ativa ? "assets/interruptor_on.png" : "assets/interruptor_off.png")
    inter.setAttribute("alt", ativa ? "Interruptor ligado" : "Interruptor desligado")
}

lamp.addEventListener("click", trocar)
inter.addEventListener("click", trocar)