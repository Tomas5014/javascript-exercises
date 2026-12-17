const findTheOldest = function(people) {
    let maisVelho = null;
    let idadeMaisVelho = -1;
    
    for (let pessoa of people){
        let anoMorte;
        if ("yearOfDeath" in pessoa){
            anoMorte = pessoa.yearOfDeath;
        }else{
            anoMorte = 2026;
        }
        let idadeAtual = anoMorte - pessoa.yearOfBirth;
        if (idadeAtual > idadeMaisVelho){
            idadeMaisVelho = idadeAtual;
            maisVelho = pessoa;
        }
    }

    return maisVelho
};

// Do not edit below this line
module.exports = findTheOldest;
