function calcularDesconto(valor) {
    if (valor <=0) {
        throw new Error("Valor invalido");
    }

   if (valor < 100) {
     return valor;
   }

   if (valor >= 100 && valor < 500) {
    return valor * 0.9;
   }

   if (valor >=500) {
    return valor *0.8;
   }
}

function classificarCliente(totalCompras) {
   if (totalCompras < 1000) {
       return 'Bronze';
   }

   if (totalCompras >= 1000 && totalCompras < 5000) {
       return 'Prata';
   }

   if (totalCompras >= 5000) {
       return 'Ouro';
   }
}


module.exports ={
    calcularDesconto,
    classificarCliente
}