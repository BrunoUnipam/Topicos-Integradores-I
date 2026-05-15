class Animal{
    constructor(nome, tipo){
        this.nome = nome;
        this.tipo = tipo;
    }
    exibirInformações(){
        return `Este é um ${this.tipo} chamado ${this.nome}`;
    }
}
const cachorro = new Animal("Satanás", "cachorro");
const gato = new Animal("Adalgamir Martins", "gato");

console.log(cachorro.exibirInformações());
console.log(gato.exibirInformações());