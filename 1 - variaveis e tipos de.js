 // node <nome do arquivo>
 // rodar um arquivo 

let pontos = 10;
// let so para criar uma variavel
pontos = 15;

console.log(pontos);
 // fazer um print na tela 

const escola = "senai";
 // cria uma variavel constante significa q nao pode ser trocada
 // escola = "tst";   //isso da erro porque  ela ja foi declarada

console.log(escola);

let cidade;
 // declaraçao da variavel
 // se tentar printar ele aparece  underfined

cidade = "curitiba"

console.log(cidade);

let estado = "parana";

console.log(estado);

const pais = "brasil";

console.log(pais);
console.log("  ")

const nome = 'Marcelo'; // tipo de variavel string "texto"
const idade = 18; // tipo de variavel number "numeros"
const altura = 1.80; //tipo de variavel number "numeros"
const matriculada = false; // tipo de variavel boolean "v ou f"
let apelido; // se tentar printar ele aparece  underfined
const responsavel = null; // tipo de variavel object "dicionario" 

 //typeof mostra o tipo da variavel 
console.log(typeof nome);
console.log(typeof idade);
console.log(typeof altura);
console.log(typeof matriculada);
console.log(typeof apelido);
console.log(typeof responsavel);
console.log(" ")

let valor = 22;
console.log(typeof valor);
valor = "ola mundo"
console.log(typeof valor);
console.log("  ")

console.log(Number('42'));
 // converte texto para numero 

console.log(+'42');
 // anbos

console.log(+'3.14');
 // tbm troca texto para um numero cor amarela para os numeros no terminal

console.log(parseInt('3.14'))
 // mostra o numero inteiro  ate bater em algo tipo  uma virgula

console.log(parseFloat("3.14 nao sou um numero"));
 // pega so numero

console.log(parseFloat('3,14')); 
 // nao le a virgula e diante dela
console.log("\n")
 


// reverse da ultima parte de number para string'texto'
console.log(String(3.14));
 // muda de numero para texto de amarelo para branco

console.log((100).toString());
 // tbm muda o numero para um texto 

console.log((3.1415926535).toFixed(5));
 // tofixed serve para decidir quantas casas decimais vai printar no terminal isso ja mudando para string"texto"

console.log(+(3.1415926535).toFixed(5));
 // simbolo + serve para converter de uma string"texto" para um numero"number"



// conversoes para boolean
console.log(Boolean(1));
 // logica simples da como true o 1 e o 0 da como false
console.log(Boolean(0));
 // 0 da como false

console.log(Boolean(""));
 // sem nada nas aspas da como false

console.log(Boolean("0"));
 // se tiver algo nas aspas ele da como true ate o proprio zero msm



// conversoes automaticas 
console.log("5" + 2);
 // print um 52 em formato em string

console.log("5" - 2);
 // loucura ele printa como numero mais pega o 5 - 2 e printa 3

console.log('5' * 2);
 // printa 10 em formato de numero 2x5 = 10



//concatenaçao de string "juntar"]

console.log('oi, ' + "mundo");
 // printa os dois junto sai um oi, mundo

const n = 'marcelo';
console.log("oi, " + n);
 // printar com uma variavel junto 

console.log(`oi, ${n}!`);
 //  simbolo para puxar uma variavel em um print

console.log(`voce e ${idade < 18 ? "menor" : "maior"} de idade`)
 // ternario
 // para fazer um calculo para verificar a idade ${} isso e aonde vai puxar a variavel 
 // ? ele informa q o calculo acaba ali e o : e um senao














