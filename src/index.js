const player1 = {
    NOME : "Mario",
    VELOCIDADE :  4,
    MANOBRABILIDADE : 3,
    PODER :  3,
    PONTOS : 0,
};

const player2 = {
    NOME : "Luigi",
    VELOCIDADE :  3,
    MANOBRABILIDADE : 4,
    PODER :  4,
    PONTOS : 0,
}

// Sincrono = Node por padrao ele e sincrono
//async e para nao rodar a funcao junto as outras
//funcao de rolar dado
async function rollDice() {
    return Math.floor(Math.random() * 6) + 1; // Math.floor e utilizado para arredondar/ Math.random para randomizar
}

// funcao para randomizar blocos
async function getRandomBlock() {
    let random = Math.random()
    let result

    switch(true){
        case random < 0.33:
            result = "RETA"
            break;
        case random < 0.66:
            result = "CURVA"
            break;
        default:
            result = "CONFRONTO"
    }

    return result

}

async function logRollResult(characterName, block, diceResult, attribute) {
        console.log(`${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`)
}


// funcao com parametros
async function playRaceEngine(character1, character2) {
    for(let round = 1; round <= 5; round++) {
        console.log(`🏁 Rodada ${round}`);

        //sortear bloco
        let block = await getRandomBlock()
        console.log(`Bloco: ${block}`)
           // rolar os dados
    let diceResult1 = await rollDice();
    let diceResult2 = await rollDice();

    //Teste de habilidade
    let TotalTestSkill1 = 0
    let TotalTestSkill2 = 0

    if(block === "RETA"){
        TotalTestSkill1 = diceResult1 + character1.VELOCIDADE;
        TotalTestSkill2 = diceResult2 + character2.VELOCIDADE;

        await logRollResult(character1.NOME, "velocidade", diceResult1, character1.VELOCIDADE)
        await logRollResult(character2.NOME, "velocidade", diceResult2, character2.VELOCIDADE)

    }

    if(block === "CURVA"){
        TotalTestSkill1 = diceResult1 + character1.MANOBRABILIDADE;
        TotalTestSkill2 = diceResult2 + character2.MANOBRABILIDADE;


        await logRollResult(character1.NOME, "manobrabilidade", diceResult1, character1.MANOBRABILIDADE)
        await logRollResult(character2.NOME, "manobrabilidade", diceResult2, character2.MANOBRABILIDADE)
    }

    if(block === "CONFRONTO"){
        let powerResult1 = diceResult1 + character1.PODER;
        let powerResult2 = diceResult2 + character2.PODER;

        console.log(`${character1.NOME} confrontou com ${character2.NOME}!`)


        await logRollResult(character1.NOME, "poder", diceResult1, character1.PODER);
        await logRollResult(character2.NOME, "poder", diceResult2, character2.PODER);


        // PODE SER FEITO =  character2.PONTOS -= powerResult1 > powerResult2 && character2.PONTOS > 0 ? 1 : 0; 
        //substitui esse if.
        if(powerResult1 > powerResult2) {
            console.log(`${character1.NOME} venceu o confronto! ${character2.NOME} perdeu 1 ponto.`)
           if(character2.PONTOS > 0){
             character2.PONTOS--;
           } ;
        };


        //PODE SER FEITO = character1.PONTOS -= powerResult2 > powerResult1 && character1.PONTOS > 0 ? 1 : 0;
        //substitui esse if.
        if (powerResult2 > powerResult1) {
            console.log(`${character2.NOME} venceu o confronto! ${character1.NOME} perdeu 1 ponto.`)
            if(character1.PONTOS > 0) {
                character2.PONTOS--;
            };
        };

        // PODE SER FEITO = console.log(powerResult2 === powerResult1 ? "Confronto empatado! Nenhum ponto foi perdido." :  "" )
        //substitui esse if.
        if(powerResult2 === powerResult1) {
            console.log("Confronto empatado! Nenhum ponto foi perdido.")
        }
    }

        // Verificando o vencedor. com ifs encadeado
    if(TotalTestSkill1 > TotalTestSkill2) {
        console.log(`${character1.NOME} marcou um ponto!`);
        character1.PONTOS++;
    }else if(TotalTestSkill2 > TotalTestSkill1) {
        console.log(`${character2.NOME} marcou um ponto!`);
        character2.PONTOS++;
    }

    console.log("-----------------------------------------")

    }
}

async function declareWinner(character1, character2) {
    console.log("Resultado final: ")
    console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)!`)
    console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)!`)


    // quando tem ifs encadeados pode cortar as {} "Clean IFs"
    if(character1.PONTOS > character2.PONTOS) {
        console.log(`\n ${character1.NOME} venceu a corrida! PARABENS!`)
    } else if (character2.PONTOS > character1.PONTOS) {
        console.log(`\n ${character2.NOME} venceu a corrida! PARABENS!`)
    }else {
        console.log("A corrida terminou em empate!")
    }
}

// funcao de entrada que vai chamar todas as outras funcoes
// funcao que executa sem precisar chamar, funcao autoinvocavel
(async function main() {
    console.log(`🏁🚨Corrida entre ${player1.NOME} e ${player2.NOME} começando...\n`);

    // await funcao tem que esperar outra executar
    await playRaceEngine(player1, player2) //  chamando parametros para a funcao playRaceEngine
    await declareWinner(player1, player2)
})();

