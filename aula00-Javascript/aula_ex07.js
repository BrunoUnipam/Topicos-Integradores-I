const cores = ['vermelho', 'verde', 'azul'];
for(const cor of cores){
    console.log(cor);
}

const pessoa = {
    nome:" Rafael",
    idade:34,
    profissão:"aluno"
};


for(const chave in pessoa){
    console.log(` ${chave}: ${pessoa[chave]}`);
}