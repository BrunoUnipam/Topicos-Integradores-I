//Exemplo 1
//Usando var(escopo global/função)

/*
var nome = "João";
console.log(nome); // Saída: João

if(true){
    var nome = "Maria";
    console.log(nome);
}
nome = 35.5
console.log(nome);

// usando escopo global 

let  idade = 34;
console.log(idade); // Saída: João

if(true){
    let idade = 35;
    console.log(idade);
}
idade = 35.5
console.log(idade);

*/

const pi = 3.14;
console.log(pi);

if(true){
    const pi =3.14159;
    console.log(pi);
}

console.log(pi);