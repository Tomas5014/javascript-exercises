const fibonacci = function(posicao) {
    if (!Number.isInteger(posicao) || posicao <= 0) return "OOPS"
    if (posicao <= 2) return 1
    
    let i = 1;
    let j = 1;
    let k = 2;
    
    for (let atual = 3; atual < posicao; atual++){
        i = j;
        j = k;
        k = i+j;
    }

    return k
};

// Do not edit below this line
module.exports = fibonacci;
