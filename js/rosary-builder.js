(function (window) {
  "use strict";

  function buildRosarySteps(prayerSteps, mysteries, selectedMystery, rosaryMeditations) {
      const steps = prayerSteps.map(step => ({...step, kind:"preparation"}));
      const ourFather = prayerSteps[2].text;
      const hailMary = prayerSteps[3].text;
      const glory = prayerSteps[4].text;
      const decadePrayer = "Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno; levai as almas todas para o Céu, principalmente as que mais precisarem.";
      const names = mysteries[selectedMystery].items;
      names.forEach((name,index) => {
        steps.push({name:"Mistério "+(index+1)+" — "+name,text:rosaryMeditations[selectedMystery][index],meditation:"Anuncia o mistério e contempla-o em silêncio.",kind:"mystery",decade:index+1});
        steps.push({name:"Pai-Nosso",text:ourFather,meditation:"Reza o Pai-Nosso no início desta dezena.",kind:"decade",decade:index+1});
        for(let bead=1;bead<=10;bead++){
          steps.push({name:"Ave-Maria · "+bead+" de 10",text:hailMary,meditation:"Contempla o mistério com Maria. Avança uma Ave-Maria de cada vez.",kind:"decade",decade:index+1});
        }
        steps.push({name:"Glória",text:glory,meditation:"Termina a dezena dando glória à Santíssima Trindade.",kind:"decade",decade:index+1});
        steps.push({name:"Oração de Fátima",text:decadePrayer,meditation:"Reza esta jaculatória, tradicionalmente associada ao Terço.",kind:"decade",decade:index+1});
      });
      steps.push({name:"Salve-Rainha",text:"Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A Vós bradamos, os degredados filhos de Eva. A Vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei. E depois deste desterro nos mostrai Jesus, bendito fruto do vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria. Rogai por nós, Santa Mãe de Deus, para que sejamos dignos das promessas de Cristo. Ámen.",meditation:"Confia a Nossa Senhora as tuas intenções.",kind:"closing"});
      steps.push({name:"Sinal da Cruz",text:"Em nome do Pai, e do Filho e do Espírito Santo. Ámen.",meditation:"Agradece este tempo de oração.",kind:"closing"});
      return steps;
    }

  window.buildRosarySteps = buildRosarySteps;
})(window);
