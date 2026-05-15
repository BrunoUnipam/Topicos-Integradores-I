function saudacao(nome){
    return "Olá, " + nome +"!";

}
console.log(saudacao("Rafael"));

const soma = function(a, b){
    return a+b;
}
console.log(soma(10,22));

const multiplicacao = (x,y)=> x *y;
console.log(multipplicacao(5,6));

const pessoa = {
    nomeUsuario: "Rafael Marinho",
    idade: 35,
    email: "rafaelmarinho@unipam.edu.br",
    usuario:"rafaelmarinho",
    saudar: function() => {
        return' oi, meu nome é ${this.nomeUsuario}, e eu sou um ${this.usuario}';
    }
}
console.log(pessoa.nomeUsuario);
console.log(pessoa.saudar());