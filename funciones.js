fucntion calcularPrecio (preciounitari, cantidad) {
    const total = precioUniario * cantidad;
    return total;
}

function puedeReservar (cantidad){
    if(cantidad <=2) {
        return true;
    } else {
        return false;
    }
}