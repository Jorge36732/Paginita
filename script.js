const boton = document.getElementById("bay");

    function mover() {
        const maxX = window.innerWidth - boton.offsetWidth;
        const maxY = window.innerHeight - boton.offsetHeight;

        boton.style.position = "fixed";
        boton.style.margin = "0";
        boton.style.left = Math.random() * maxX + "px";
        boton.style.top = Math.random() * maxY + "px";
    }

let clics = 0;

boton.addEventListener("click", function () {
    mover();
    clics++;

    if (clics === 5) {
        document.getElementById("no").classList.add("oculto");
        document.getElementById("enojado").classList.remove("oculto");
        document.getElementById("mensaje2").classList.remove("oculto");
    }

});
    /*boton.addEventListener("mouseover", mover);
    boton.addEventListener("click", mover); */

    document.getElementById("si").addEventListener("click", function () {
    document.getElementById("no").classList.add("oculto");     
    document.getElementById("si2").classList.remove("oculto");  

     document.getElementById("botones").classList.add("oculto");     
    document.getElementById("mensaje").classList.remove("oculto");  

    document.getElementById("enojado").classList.add("oculto");
document.getElementById("mensaje2").classList.add("oculto");


});