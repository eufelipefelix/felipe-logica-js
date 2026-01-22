const n1 = 20
const n2 = 30

//console.log(n1+n2)

const soma = n1+n2;

//console.log(soma);

//const media = (n1 + n2) / 2;
const media = soma / 2;

console.log(media);

//utilizando função
// 1 - função anonima (não possui nome)
/* function () {

}
 */
// 2 - função com nome tem a importancia de ser chamada e executada quando chamado pelo nome. ex.: somar()
function somar() {
const n1 = 80;
const n2 = 40;

const resultado = n1 + n2;
console.log(resultado)
}


somar();//chamando a função

// parametros ou argumentos
function somar(n1,n2) {
    const resultado = n1 + n2;
    console.log(resultado);
}

//chamando  função e passando os parametros
somar(80, 40);
somar(100, 400);
somar(80, 69, 8957);
somar(879545, 40.65)
somar(96254157, 8888);

/*
//criar uma função para calcular a media e exibir no console a desta forma

A soma é: 45
A média é: 25

media(85, 52)

*/
function media2numeros(numero1, numero2) {
    const soma = numero1 = numero2;
    console.log('A soma é:', soma);

    const media = soma / 2;
    console.log('a media é:', media)

    }

media2numeros(85,52);

//concatenar strings no console.
// 1 - utilizando virgula (texto, separado de outro texto variável por virgula)