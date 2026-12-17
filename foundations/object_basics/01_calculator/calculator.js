const add = function(primeiroNumero, segundoNumero) {
  return primeiroNumero + segundoNumero;
};

const subtract = function(primeiroNumero, segundoNumero) {
	return primeiroNumero - segundoNumero;
};

const sum = function(array) {
	return array.reduce((acumulador, item) => (acumulador + item), 0)
};

const multiply = function(array) {
  return array.reduce((acumulador, item) => (acumulador * item), 1)
};

const power = function(base, expoente) {
	return base ** expoente
};

const factorial = function(numero) {
	if (numero <= 0 ) return 1;
  
  let fatorial = 1;
  
  for(let i = 1; i <= numero; i++){
    fatorial = fatorial * i;
  }

  return fatorial;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
