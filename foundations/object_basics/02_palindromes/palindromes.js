const palindromes = function (string) {
    let palavra = string.toLowerCase();

    let caracteres = palavra.split("").filter((caracter) => (
        (caracter.charCodeAt(0) >= 97 && caracter.charCodeAt(0) <= 122) || (caracter.charCodeAt(0) >= 48 && caracter.charCodeAt(0) <= 57)
    ));

    let i = 0;
    let j = caracteres.length - 1;

    while (i < j){
        if (caracteres[i] != caracteres[j]) return false
        i++;
        j--;
    }

    return true;

};

// Do not edit below this line
module.exports = palindromes;
