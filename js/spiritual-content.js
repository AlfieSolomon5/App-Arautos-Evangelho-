(function (window) {
  "use strict";

  function getDailySpiritualContent(data) {
  const celebration = String(data.celebration || "").toLocaleLowerCase("pt-PT");
  const agenda = String(data.agenda || "").toLocaleLowerCase("pt-PT");
  const liturgy = celebration + " " + agenda;

  // Conteúdo original ligado ao Evangelho da Anunciação.
  if (/lc\s*1,\s*26\s*-\s*38/.test(liturgy) || /domingo iv do advento/.test(celebration)) {
    return {
      title: "Com Maria, dizer «sim» a Deus",
      text: "No Evangelho da Anunciação (Lc 1, 26-38), Maria acolhe a palavra do Anjo com fé e disponibilidade. Sem conhecer todos os caminhos, confia em Deus e entrega-Lhe a sua vida. O seu «sim» abre espaço à vinda do Salvador. Também nós somos convidados a escutar, confiar e responder com generosidade ao chamamento de Deus.",
      practice: "Escolhe hoje uma situação em que te custa confiar. Apresenta-a a Deus em silêncio e procura dar um pequeno passo de disponibilidade, serviço ou reconciliação.",
      prayerTitle: "Senhor, ensina-me a dizer «sim»",
      prayer: "Senhor, que escolheste Maria para ser a Mãe do Salvador, dá-me um coração atento à tua Palavra. Quando não compreender os teus caminhos, fortalece a minha confiança. Ensina-me a acolher a tua vontade com humildade e a levar Jesus aos outros através das minhas palavras e obras. Ámen."
    };
  }

  if (/advento/.test(liturgy)) {
    return {
      title: "Preparar o coração para o Senhor",
      text: "O Advento educa-nos na esperança vigilante. A Igreja convida-nos a preparar o caminho do Senhor, não apenas com sinais exteriores, mas com um coração disponível para acolher Cristo. A espera cristã torna-se confiança, conversão e caridade concreta.",
      practice: "Faz hoje um momento de silêncio e identifica algo que possas preparar no coração: pedir perdão, reconciliar-te com alguém ou ajudar quem precisa.",
      prayerTitle: "Vem, Senhor Jesus",
      prayer: "Senhor Jesus, desperta em mim uma esperança firme e um coração vigilante. Afasta de mim a indiferença e ensina-me a preparar a tua vinda pela oração, pela conversão e pelo amor ao próximo. Vem habitar na minha vida. Ámen."
    };
  }
  if (/quaresma/.test(liturgy)) {
    return {
      title: "Caminhar na conversão",
      text: "A Quaresma é um tempo de regresso ao essencial: escutar a Palavra, reconhecer aquilo que precisa de conversão e abrir o coração à misericórdia de Deus. A oração, o jejum e a caridade ajudam-nos a caminhar com Cristo.",
      practice: "Escolhe uma renúncia simples que te ajude a libertar tempo ou atenção para Deus e para alguém que precise de ti.",
      prayerTitle: "Converte o meu coração",
      prayer: "Senhor, tem misericórdia de mim e renova o meu coração. Dá-me humildade para reconhecer os meus erros, coragem para mudar e generosidade para servir. Conduz-me contigo no caminho da vida nova. Ámen."
    };
  }
  if (/páscoa|pascoa/.test(liturgy)) {
    return {
      title: "Viver na alegria da Ressurreição",
      text: "A Páscoa anuncia que Cristo está vivo e que o amor de Deus é mais forte do que o pecado e a morte. A alegria pascal não ignora as dificuldades: ilumina-as com a esperança e envia-nos a ser testemunhas de vida nova.",
      practice: "Leva hoje esperança a alguém: escuta com atenção, oferece ajuda ou dirige uma palavra que anime e reconcilie.",
      prayerTitle: "Cristo ressuscitado, fica comigo",
      prayer: "Senhor Jesus, vencedor da morte, renova em mim a alegria da tua Ressurreição. Que a tua luz ilumine as minhas escolhas e que a minha vida seja sinal de esperança, paz e caridade. Ámen."
    };
  }
  if (/natal/.test(liturgy)) {
    return {
      title: "Acolher Deus que Se faz próximo",
      text: "No mistério do Natal contemplamos o Filho de Deus que vem ao nosso encontro e assume a nossa humanidade. Em Jesus, Deus faz-Se próximo; por isso, cada pessoa merece ser acolhida com respeito, ternura e caridade.",
      practice: "Procura estar verdadeiramente presente para alguém que esteja só ou necessitado de atenção.",
      prayerTitle: "Jesus, nasce no meu coração",
      prayer: "Menino Jesus, obrigado por vires ao encontro da humanidade. Faz do meu coração uma morada acolhedora e ensina-me a reconhecer-Te nos irmãos, sobretudo nos mais frágeis. Ámen."
    };
  }
  return {
    title: "A Palavra de Deus na vida quotidiana",
    text: "A celebração de hoje reúne a Igreja em oração e convida-nos a deixar que a Palavra de Deus ilumine a vida. A santidade cresce na fidelidade quotidiana: na oração sincera, no cumprimento dos deveres e na caridade vivida com simplicidade.",
    practice: "Reserva alguns minutos para ler o Evangelho indicado no calendário. Guarda uma palavra que te toque e procura traduzi-la hoje num gesto concreto.",
    prayerTitle: "Senhor, guia os meus passos",
    prayer: "Senhor, abre o meu coração à tua Palavra. Ilumina as minhas decisões, fortalece-me nas dificuldades e ensina-me a amar com obras e em verdade. Que este dia seja vivido na tua presença e ao serviço dos meus irmãos. Ámen."
  };
}

  window.getDailySpiritualContent = getDailySpiritualContent;
})(window);
