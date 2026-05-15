const mapa = new Map();

mapa.set('nome', 'Rafael');
mapa.set('idade', 35);

console.log(mapa.get('nome'));
console.log(mapa.has('idade'));

const obj = {id:1};

const weakmap =  new WeakMap();
weakmap.set(obj, 'valor asssociado a chave');

console.log(weakmap.get(obj));