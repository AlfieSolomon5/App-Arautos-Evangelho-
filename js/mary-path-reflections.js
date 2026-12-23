(function (window) {
  "use strict";

  const maryPathReflections = [
  {reference:"LUCAS 1, 38",title:"Um coração disponível",reflection:"Maria acolheu o convite de Deus com humildade e confiança. Também nós podemos abrir espaço para Deus nas decisões pequenas e grandes, sem exigir compreender antecipadamente todo o caminho.",purpose:"Antes de uma decisão, faz uma pausa e pede a Deus luz e serenidade."},
  {reference:"JOÃO 2, 5",title:"Fazer o que Jesus nos diz",reflection:"Nas bodas de Caná, Maria orienta os servidores para Jesus. A sua presença discreta ensina-nos que a verdadeira devoção nos aproxima de Cristo e nos ajuda a pôr em prática a Sua Palavra.",purpose:"Escolhe uma palavra do Evangelho e procura vivê-la numa situação concreta."},
  {reference:"LUCAS 2, 19",title:"Guardar no coração",reflection:"Maria guardava os acontecimentos e meditava neles. Nem tudo se entende no momento em que acontece. A oração ajuda-nos a reler a vida com fé e a descobrir nela os sinais da presença de Deus.",purpose:"Reserva cinco minutos de silêncio para recordar o teu dia diante de Deus."},
  {reference:"LUCAS 1, 46-47",title:"Um coração agradecido",reflection:"O louvor de Maria nasce de um coração que reconhece a ação de Deus. A gratidão não apaga as dificuldades, mas ajuda-nos a não deixar que elas ocupem todo o horizonte.",purpose:"Agradece a Deus por três dons concretos e manifesta gratidão a alguém."},
  {reference:"JOÃO 19, 26-27",title:"Permanecer junto de quem sofre",reflection:"Junto da cruz, Maria permanece fiel. A sua presença recorda-nos que amar é também acompanhar, escutar e não abandonar quem atravessa momentos difíceis.",purpose:"Procura alguém que precise de atenção e oferece-lhe tempo para escutar."},
  {reference:"LUCAS 2, 51",title:"Santificar o quotidiano",reflection:"A vida de Maria em Nazaré foi feita de gestos simples e fidelidade diária. Também o trabalho, a família e as tarefas comuns podem tornar-se lugar de encontro com Deus quando são vividos com amor.",purpose:"Realiza uma tarefa habitual com especial cuidado e espírito de serviço."},
  {reference:"ACTOS 1, 14",title:"Rezar em comunhão",reflection:"Maria rezava com os discípulos, reunida com a comunidade. A fé cresce quando caminhamos juntos, sustentando-nos mutuamente na oração e na esperança.",purpose:"Reza hoje por uma pessoa da tua comunidade e, se possível, contacta-a."}
];

  function getMaryPathReflection(date = new Date()) {
    const now = new Date(date);
    const start = new Date(now.getFullYear(), 0, 0);
    const dayNumber = Math.floor((now - start) / 86400000);
    const item = maryPathReflections[(dayNumber - 1) % maryPathReflections.length];
    const dateLabel = now.toLocaleDateString("pt-PT", {
      weekday: "long", day: "numeric", month: "long"
    });
    return { ...item, dateLabel };
  }

  window.getMaryPathReflection = getMaryPathReflection;
})(window);
