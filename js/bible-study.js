(function () {
  const studies = [
    {id:"cana",book:"Evangelho segundo São João",group:"Novo Testamento",title:"As Bodas de Caná",reference:"João 2, 1–11",key:"João 2, 5",summary:"Maria apresenta a Jesus uma necessidade concreta. A sua indicação aos serventes — fazer tudo o que Jesus disser — conduz o olhar para Cristo.",context:"O episódio situa-se no início dos sinais de Jesus, numa festa de casamento em Caná da Galileia. No ambiente bíblico, o casamento é imagem de aliança, alegria e comunhão. A falta de vinho ameaçava a alegria da celebração.",interpretation:"O sinal manifesta a glória de Jesus e suscita a fé dos discípulos. A intervenção de Maria não ocupa o lugar de Cristo: encaminha os serventes para a obediência à sua palavra. A água destinada às purificações transforma-se em vinho abundante, sinal da novidade que Jesus inaugura.",links:["Génesis 2, 18–24 — a aliança matrimonial","Isaías 25, 6–9 — o banquete preparado por Deus","Apocalipse 19, 6–9 — as núpcias do Cordeiro"],life:"A atitude de Maria ensina a reconhecer as necessidades dos outros, a apresentá-las a Jesus e a confiar na sua palavra. Em que situação concreta posso fazer o que Cristo me pede?",practice:"Lê João 2, 1–11 numa Bíblia católica. Repara no que Maria diz, no que Jesus faz e na resposta dos serventes. Depois escolhe uma palavra de Jesus que possas pôr em prática."},
    {id:"creation",book:"Génesis",group:"Antigo Testamento",title:"A criação e a dignidade humana",reference:"Génesis 1, 1–31; 2, 1–4",key:"Génesis 1, 26–27",summary:"A criação é apresentada como dom de Deus. O ser humano, criado à imagem e semelhança divina, possui uma dignidade que deve ser reconhecida e respeitada.",context:"Os primeiros capítulos do Génesis pertencem à grande narrativa bíblica das origens. Não são um manual científico; proclamam verdades fundamentais sobre Deus, a criação, o ser humano e a responsabilidade de cuidar do mundo.",interpretation:"Deus é a origem de tudo o que existe e contempla a criação como boa. A imagem de Deus confere a cada pessoa uma dignidade que não depende da idade, capacidade, condição social ou utilidade. O domínio humano sobre a criação deve ser entendido como responsabilidade e cuidado.",links:["Salmo 8 — a dignidade humana diante de Deus","Sabedoria 11, 24–26 — o amor de Deus por tudo o que existe","Colossenses 1, 15–17 — Cristo e a criação"],life:"Receber a vida como dom conduz à gratidão e ao respeito por cada pessoa. Também nos chama a cuidar responsavelmente da criação.",practice:"Agradece a Deus por três dons concretos da criação e identifica uma atitude com que possas proteger a dignidade de alguém ou cuidar melhor do ambiente."},
    {id:"abraham",book:"Génesis",group:"Antigo Testamento",title:"Abraão e a promessa de Deus",reference:"Génesis 12, 1–9; 15, 1–6; 22, 1–18",key:"Génesis 12, 1–3",summary:"Deus chama Abraão a deixar a sua terra e confia-lhe uma promessa: nele serão abençoadas todas as famílias da terra.",context:"As narrativas de Abraão pertencem ao ciclo dos patriarcas, em Génesis 12–25. Apresentam uma família chamada a confiar em Deus num caminho marcado por promessas, deslocações, espera e provações.",interpretation:"A aliança com Abraão ocupa um lugar fundamental na história da salvação. Deus toma a iniciativa e promete uma descendência e uma bênção que ultrapassará a própria família de Abraão. A tradição cristã reconhece nesta promessa uma preparação para a bênção oferecida a todos os povos em Cristo.",links:["Génesis 15, 1–6 — a promessa da descendência","Génesis 17, 1–8 — a aliança com Abraão","Romanos 4, 1–25 — Abraão, modelo de fé","Gálatas 3, 6–14 — a bênção chega aos povos"],life:"A caminhada de Abraão ensina que a fé é confiança que se traduz em passos concretos, mesmo quando ainda não vemos todo o caminho.",practice:"Lê Génesis 12, 1–9 e identifica o que Deus pede a Abraão, o que lhe promete e como ele responde. Pensa num passo de confiança que possas dar."},
    {id:"moses",book:"Êxodo",group:"Antigo Testamento",title:"A libertação do povo de Deus",reference:"Êxodo 3, 1–15; 12, 1–14; 14, 10–31",key:"Êxodo 3, 14",summary:"Deus escuta o clamor do seu povo, chama Moisés e revela-se como aquele que está presente e liberta.",context:"O livro do Êxodo narra a opressão dos Israelitas no Egipto, a vocação de Moisés, a saída da escravidão e o caminho para a aliança. A memória da libertação torna-se central na fé de Israel.",interpretation:"A iniciativa pertence a Deus: Ele vê, escuta, conhece o sofrimento e chama Moisés a colaborar. A Páscoa judaica recorda a passagem da escravidão para a liberdade e prepara, na leitura cristã, a compreensão da Páscoa de Cristo.",links:["Deuteronómio 6, 20–25 — memória da libertação","Salmo 136 — a misericórdia de Deus na história","Lucas 9, 28–36 — a Páscoa de Jesus"],life:"A libertação bíblica recorda que Deus não é indiferente ao sofrimento. O discípulo é chamado a cooperar com a justiça, a dignidade e a liberdade dos outros.",practice:"Lê os textos indicados e observa como Deus chama Moisés. Identifica um medo que te impede de responder a um bem que podes fazer."},
    {id:"psalm23",book:"Salmos",group:"Antigo Testamento",title:"O Senhor é o meu pastor",reference:"Salmo 23 (22)",key:"Salmo 23 (22), 1",summary:"A imagem do pastor exprime a confiança em Deus, que guia, alimenta e acompanha mesmo nos caminhos difíceis.",context:"Os salmos são orações poéticas de Israel: louvor, súplica, acção de graças e lamento. Este salmo usa imagens da vida pastoril e da hospitalidade para falar da proximidade de Deus.",interpretation:"Deus não promete uma vida sem dificuldades; promete a sua presença. As pastagens, as águas tranquilas, o vale escuro e a mesa preparada descrevem diferentes experiências da caminhada humana sob o cuidado do Senhor.",links:["Ezequiel 34, 11–16 — Deus procura as suas ovelhas","Salmo 23 (22) — oração de confiança","João 10, 1–18 — Jesus, o Bom Pastor","1 Pedro 2, 21–25 — Cristo, pastor e guarda"],life:"A confiança cristã não elimina as provações, mas permite atravessá-las sem pensar que estamos abandonados. Cristo conhece cada pessoa e chama-a pelo nome.",practice:"Reza lentamente o salmo. Detém-te na imagem que mais corresponde ao teu momento de vida e entrega a Deus uma preocupação concreta."},
    {id:"isaiah",book:"Isaías",group:"Antigo Testamento",title:"A promessa do Emanuel",reference:"Isaías 7, 10–14; 9, 1–6",key:"Isaías 7, 14",summary:"No meio de uma situação de insegurança, surge a promessa de que Deus permanece com o seu povo.",context:"Isaías exerce o seu ministério num período de tensão política e ameaça para Judá. Os oráculos devem ser lidos no seu contexto histórico e também na forma como a tradição cristã os relaciona com o nascimento de Jesus.",interpretation:"O sinal do Emanuel proclama a presença de Deus no meio do seu povo. A leitura cristã reconhece em Jesus o cumprimento pleno desta promessa, sem apagar o contexto original do profeta.",links:["Mateus 1, 18–25 — o nascimento de Jesus e o Emanuel","Lucas 1, 26–38 — a anunciação","João 1, 1–14 — o Verbo fez-se carne"],life:"A fé não significa ausência de incerteza. Significa aprender a reconhecer a presença de Deus e a permanecer fiel no meio das decisões difíceis.",practice:"Lê Isaías 7 e Mateus 1 em conjunto. Repara na continuidade entre a esperança anunciada e a pessoa de Jesus."},
    {id:"beatitudes",book:"Evangelho segundo São Mateus",group:"Novo Testamento",title:"As Bem-aventuranças",reference:"Mateus 5, 1–12",key:"Mateus 5, 3–12",summary:"Jesus apresenta o caminho do Reino: humildade, misericórdia, pureza de coração, justiça e paz.",context:"As Bem-aventuranças abrem o Sermão da Montanha, um grande discurso de Jesus no Evangelho segundo São Mateus. São uma síntese da vida nova dos discípulos.",interpretation:"Jesus não chama felizes os que procuram sofrimento, mas proclama a esperança de Deus para os pobres, os aflitos, os mansos e os perseguidos. A felicidade anunciada nasce da relação com Deus e da justiça do seu Reino.",links:["Isaías 61, 1–3 — a boa notícia aos pobres","Lucas 6, 20–23 — as bem-aventuranças","Tiago 2, 1–7 — não fazer acepção de pessoas"],life:"As Bem-aventuranças questionam os critérios de sucesso e convidam a uma vida marcada pela misericórdia, pela justiça e pela paz.",practice:"Escolhe uma Bem-aventurança e procura uma acção concreta para a viver durante esta semana."},
    {id:"prodigal",book:"Evangelho segundo São Lucas",group:"Novo Testamento",title:"O pai misericordioso",reference:"Lucas 15, 11–32",key:"Lucas 15, 20",summary:"A parábola revela a misericórdia do Pai, que acolhe o filho que regressa e convida também o irmão mais velho a entrar na alegria da reconciliação.",context:"A parábola surge como resposta de Jesus às críticas por acolher pecadores. Faz parte de um conjunto de parábolas sobre a alegria de encontrar o que estava perdido.",interpretation:"O centro da narrativa é a misericórdia do pai. O filho mais novo reconhece o seu erro e regressa; o pai toma a iniciativa de o acolher. O irmão mais velho revela a dificuldade de aceitar uma misericórdia oferecida também ao outro.",links:["Oséias 11, 1–9 — o amor de Deus pelo seu povo","Salmo 51 (50) — oração de arrependimento","2 Coríntios 5, 17–21 — reconciliação em Cristo"],life:"A parábola convida a confiar no perdão de Deus e a abandonar a dureza de coração que impede de acolher a conversão dos outros.",practice:"Lê a parábola devagar. Identifica com qual das personagens mais te reconheces e pensa num passo possível de reconciliação."},
    {id:"resurrection",book:"Evangelho segundo São João",group:"Novo Testamento",title:"A ressurreição de Lázaro",reference:"João 11, 1–44",key:"João 11, 25–26",summary:"Jesus revela-se como ressurreição e vida. Diante da dor humana, manifesta compaixão e chama à fé.",context:"O episódio encontra-se na parte do Evangelho de João dedicada aos sinais de Jesus. A narrativa prepara a decisão das autoridades contra Jesus e aponta para a sua própria Páscoa.",interpretation:"Jesus não permanece distante do sofrimento: comove-se e chora. Ao chamar Lázaro para fora do túmulo, manifesta que a vida vem dele. O sinal conduz à fé, mas também antecipa o conflito que levará à Paixão.",links:["Ezequiel 37, 1–14 — a visão dos ossos secos","João 5, 19–29 — o Filho dá a vida","1 Coríntios 15, 12–28 — a esperança da ressurreição"],life:"A esperança cristã não nega o luto. Sustenta-nos na certeza de que a morte não tem a última palavra e de que Cristo acompanha quem sofre.",practice:"Apresenta a Jesus uma situação de dor tua ou de alguém próximo. Lê o texto procurando as palavras e os gestos de Cristo."}
  ];
  const themes = [
    {name:"Fé e confiança",description:"Aprender a confiar em Deus nas circunstâncias da vida.",ids:["psalm23","isaiah","cana"]},
    {name:"Oração",description:"Descobrir a oração como relação viva com Deus.",ids:["psalm23","moses"]},
    {name:"Misericórdia e perdão",description:"Compreender o perdão de Deus e aprender a perdoar.",ids:["prodigal","beatitudes"]},
    {name:"Jesus Cristo",description:"Conhecer a identidade, as palavras e os sinais de Jesus.",ids:["cana","beatitudes","resurrection"]},
    {name:"Nossa Senhora",description:"Acompanhar a presença e a missão de Maria na história da salvação.",ids:["cana","isaiah"]},
    {name:"Vida cristã",description:"Traduzir o Evangelho em atitudes concretas.",ids:["beatitudes","creation","prodigal"]},
    {name:"Esperança e vida eterna",description:"Aprofundar a promessa de vida que recebemos em Cristo.",ids:["resurrection","isaiah"]},
    {name:"Criação e dignidade humana",description:"Reconhecer a vida como dom e cada pessoa como imagem de Deus.",ids:["creation"]}
  ];
  const stages = [
    {id:"origens",title:"1. As origens e a criação",description:"A criação, a dignidade humana e o início da história da humanidade.",ids:["creation"]},
    {id:"patriarcas",title:"2. Os patriarcas e a promessa",description:"Abraão, Isaac, Jacob e José: Deus chama um povo e prepara uma aliança.",ids:["abraham"]},
    {id:"exodo",title:"3. O Êxodo e a Aliança",description:"Moisés, a libertação do Egipto, a Páscoa e a caminhada do povo.",ids:["moses"]},
    {id:"reino",title:"4. A Terra Prometida, os reis e a oração",description:"A entrada na Terra Prometida, a monarquia de Israel e a tradição de oração dos Salmos.",ids:["psalm23"]},
    {id:"profetas",title:"5. Os profetas e a esperança",description:"A missão dos profetas, as crises do povo, o exílio e a esperança da vinda do Messias.",ids:["isaiah"]},
    {id:"jesus",title:"6. Jesus Cristo: promessa e cumprimento",description:"A vida de Jesus, os sinais, os ensinamentos, a Paixão e a Ressurreição.",ids:["cana","beatitudes","prodigal","resurrection"]},
    {id:"igreja",title:"7. A Igreja nascente",description:"Pentecostes, os Apóstolos, os Actos e as primeiras comunidades cristãs.",ids:[]},
    {id:"consumacao",title:"8. A consumação da História da Salvação",description:"As cartas apostólicas, a esperança cristã e o Apocalipse.",ids:[]}
  ];
  let mode = "chronological";
  const byId = id => studies.find(study => study.id === id);
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function openBibleStudy(id) {
    const study = byId(id);
    const detail = document.getElementById("bibleStudyDetail");
    const browse = document.getElementById("bibleStudyBrowse");
    if (!study || !detail || !browse) return;
    detail.replaceChildren();
    const back = el("button", "bible-detail-back", "← Voltar aos estudos");
    back.type = "button";
    back.addEventListener("click", () => { detail.hidden = true; browse.hidden = false; });
    detail.append(back, el("p", "eyebrow", study.book.toUpperCase()), el("h3", "", study.title), el("p", "bible-reference", study.reference));
    const sections = [["Passagem central", study.key + " — versículo(s) a observar na leitura bíblica."],["Ideia principal",study.summary],["Contexto histórico e literário",study.context],["Interpretação na fé católica",study.interpretation],["Relação com outras passagens",study.links.join("\n")],["Aplicação à vida cristã",study.life],["Proposta de leitura e oração",study.practice]];
    sections.forEach(([heading, body]) => {
      detail.append(el("h4", "", heading));
      if (heading === "Relação com outras passagens") {
        const list = el("ul"); study.links.forEach(item => list.append(el("li", "", item))); detail.append(list);
      } else detail.append(el("p", "", body));
    });
    detail.hidden = false; browse.hidden = true;
    detail.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function option(study) {
    const button = el("button", "bible-study-option"); button.type = "button";
    const text = el("span"); text.append(el("strong", "", study.title), el("small", "", study.reference + " · " + study.book));
    button.append(text, el("span", "", "→")); button.addEventListener("click", () => openBibleStudy(study.id)); return button;
  }
  function setBibleStudyMode(nextMode) {
    mode = nextMode === "themes" ? "themes" : "chronological";
    document.querySelectorAll("[data-bible-mode]").forEach(button => {
      const active = button.dataset.bibleMode === mode; button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active));
    });
    renderBrowse();
    const detail = document.getElementById("bibleStudyDetail"); if (detail) detail.hidden = true;
  }
  function renderBrowse() {
    const root = document.getElementById("bibleStudyBrowse"); if (!root) return;
    root.replaceChildren(); root.hidden = false;
    if (mode === "chronological") {
      root.append(el("p", "bible-path-intro", "Segue os acontecimentos pela ordem da História da Salvação. O percurso será aprofundado progressivamente, sem saltar os passos que ajudam a compreender a aliança de Deus com a humanidade."));
      stages.forEach(stage => {
        const section = el("section", "bible-stage");
        section.append(el("h3", "bible-group-title", stage.title));
        section.append(el("p", "bible-stage-description", stage.description));
        const available = stage.ids.map(byId).filter(Boolean);
        if (available.length) available.forEach(study => section.append(option(study)));
        else section.append(el("p", "bible-stage-pending", "Os estudos desta etapa serão acrescentados progressivamente."));
        root.append(section);
      });
    } else {
      themes.forEach(theme => {
        const button = el("button", "bible-study-option"); button.type = "button";
        const text = el("span"); text.append(el("strong", "", theme.name), el("small", "", theme.description)); button.append(text, el("span", "", "→"));
        button.addEventListener("click", () => {
          root.replaceChildren(); root.append(el("h3", "bible-group-title", theme.name));
          theme.ids.map(byId).filter(Boolean).forEach(study => root.append(option(study)));
          const back = el("button", "bible-detail-back", "← Todos os temas"); back.type="button"; back.addEventListener("click", renderBrowse); root.prepend(back);
        });
        root.append(button);
      });
    }
  }
  window.getBibleStudyCurriculum = () => stages.map(stage => ({ id: stage.id, title: stage.title, studyIds: [...stage.ids] }));
  window.openBibleStudy = openBibleStudy;
  window.setBibleStudyMode = setBibleStudyMode;
  window.initBibleStudy = renderBrowse;
})();