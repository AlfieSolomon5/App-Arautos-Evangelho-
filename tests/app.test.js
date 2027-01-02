import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("os scripts JavaScript incorporados têm sintaxe válida", () => {
  const blocks = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter((match) => !/\bsrc\s*=/.test(match[1]))
    .map((match) => match[2])
    .filter((content) => content.trim());
  assert.ok(blocks.length > 0, "não foram encontrados scripts incorporados");
  blocks.forEach((content, index) => {
    assert.doesNotThrow(() => new vm.Script(content, { filename: 'index-inline-' + (index + 1) + '.js' }));
  });
});

test("os IDs HTML são únicos", () => {
  const ids = [...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map((match) => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  assert.deepEqual([...new Set(duplicates)], [], "existem IDs duplicados");
});

test("os recursos locais referenciados existem no repositório", () => {
  const refs = [...html.matchAll(/(?:src|href)\s*=\s*["'](\/[^"'?#]*)(?:[?#][^"']*)?["']/gi)]
    .map((match) => match[1]);
  const missing = [...new Set(refs)].filter((url) => {
    const relative = url === "/" ? "index.html" : url.replace(/^\//, "");
    return !fs.existsSync(path.join(root, relative));
  });
  assert.deepEqual(missing, [], "há referências locais sem ficheiro correspondente");
});

test("as dependências externas usam versões exactas", () => {
  assert.match(html, /@supabase\/supabase-js@2\.121\.0(?:["'])/,
    "o SDK Supabase deve permanecer fixado numa versão exacta");
  assert.match(html, /leaflet@1\.9\.4\//,
    "a versão do Leaflet deve permanecer fixada");
  assert.doesNotMatch(html, /@supabase\/supabase-js@2(?:["'])/,
    "não deve ser usada a versão flutuante @2 do Supabase");
});

test("a interface adapta a navegação a telemóvel, tablet e computador", () => {
  assert.match(html, /@media \(max-width: 699px\)/);
  assert.match(html, /@media \(min-width: 700px\)/);
  assert.match(html, /@media \(min-width: 1024px\)/);
  assert.match(html, /\.bottom-nav\s*\{[\s\S]*?flex-direction:\s*column/);
  assert.match(html, /\.library-reading-layout\s*\{[\s\S]*?grid-template-columns/);
});

test("a barra lateral de computador mantém o cabeçalho alinhado e identificável", () => {
  assert.match(html, /@media \(min-width: 1024px\)\s*\{[\s\S]*?\.app-header\s*\{\s*margin-left:\s*0;\s*width:\s*auto;/);
  assert.match(html, /\.bottom-nav::before\s*\{[\s\S]*?content:\s*"CAMINHO DE MARIA"/);
  assert.match(html, /\.bottom-nav::after\s*\{[\s\S]*?content:\s*"AD IESUM PER MARIAM"/);
});

test("o ecrã inicial separa caminhos de oração de formação e leitura", () => {
  const home = html.slice(html.indexOf('id="inicio"'), html.indexOf('id="encontrar-igreja"'));
  assert.match(home, /Os caminhos da oração/);
  assert.match(home, /Formação e leitura/);
  assert.match(home, /showScreen\('estudo-biblico'\)/);
  assert.match(home, /showScreen\('biblioteca'\)/);
  assert.equal((home.match(/library-feature/g) || []).length, 1);
});

test("a navegação sincroniza o histórico interno com o botão voltar do navegador", () => {
  const appScript = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(match => !/\bsrc\s*=/.test(match[1]))
    .map(match => match[2])
    .find(script => script.includes("function showScreen"));
  assert.ok(appScript, "script principal de navegação encontrado");
  assert.match(appScript, /window\.history\.pushState\(\{ screen: id \}/);
  assert.match(appScript, /window\.history\.back\(\)/);
  assert.match(appScript, /window\.addEventListener\("popstate"/);
  assert.match(appScript, /fromPopstate: true/);
  assert.match(appScript, /aria-current/, "a secção activa continua identificada");
});

test("o manifesto PWA é JSON válido e mantém modo standalone", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.webmanifest"), "utf8"));
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.lang, "pt-PT");
});

test("o service worker declara uma versão de cache", () => {
  const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  assert.match(sw, /caminho-de-maria-shell-v\d+/);
});

test("as funções de data respeitam o fuso horário de Portugal", () => {
  const source = fs.readFileSync(path.join(root, "js/date-utils.js"), "utf8");
  const createContext = (instant) => {
    class FixedDate extends Date {
      constructor(...args) {
        super(...(args.length ? args : [instant]));
      }
    }
    const context = { Date: FixedDate };
    vm.runInNewContext(source, context);
    return context;
  };

  assert.equal(createContext("2026-12-22T23:30:00.000Z").portugalTodayISO(), "2026-12-22");
  assert.equal(createContext("2026-07-01T23:30:00.000Z").portugalTodayISO(), "2026-07-02");
});

test("a data é apresentada em português de Portugal", () => {
  const source = fs.readFileSync(path.join(root, "js/date-utils.js"), "utf8");
  const context = {};
  vm.runInNewContext(source, context);
  const formatted = context.formatPortugalDate("2026-12-22").toLowerCase();

  assert.match(formatted, /terça-feira/);
  assert.match(formatted, /22/);
  assert.match(formatted, /dezembro/);
  assert.match(formatted, /2026/);
});

test("a função de apresentação da data litúrgica está disponível no script principal", () => {
  const start = html.indexOf("function formatLiturgyDate(dateString)");
  const end = start < 0 ? -1 : html.indexOf("/* PAINEL HOJE", start);
  assert.ok(start >= 0 && end > start, "a função deve estar incluída no HTML principal para garantir disponibilidade no Safari");
  const source = html.slice(start, end).trim();
  const context = {};
  vm.runInNewContext(source, context);
  const formatted = context.formatLiturgyDate("22/12/2026").toLowerCase();

  assert.match(formatted, /terça-feira/);
  assert.match(formatted, /22/);
  assert.match(formatted, /dezembro/);
  assert.match(formatted, /2026/);
  assert.equal(context.formatLiturgyDate("data inválida"), "data inválida");
});


test("a reflexão espiritual diária é fornecida pelo módulo independente", () => {
  const source = fs.readFileSync(path.join(root, "js/spiritual-content.js"), "utf8");
  const window = {};
  vm.runInNewContext(source, { window });
  assert.equal(typeof window.getDailySpiritualContent, "function");

  const advent = window.getDailySpiritualContent({ celebration: "Segunda-feira do Advento", agenda: "" });
  assert.equal(advent.title, "Preparar o coração para o Senhor");
  assert.ok(advent.text.length > 0);
  assert.ok(advent.practice.length > 0);
  assert.ok(advent.prayer.length > 0);

  const ordinary = window.getDailySpiritualContent({ celebration: "Memória facultativa", agenda: "" });
  assert.equal(ordinary.title, "A Palavra de Deus na vida quotidiana");
});

test("o módulo do Terço constrói os passos sem depender do DOM", () => {
  const source = fs.readFileSync(path.join(root, "js/rosary-builder.js"), "utf8");
  const window = {};
  vm.runInNewContext(source, { window });
  assert.equal(typeof window.buildRosarySteps, "function");

  const prayerSteps = [
    { name: "Sinal da Cruz", text: "Sinal", meditation: "Preparação" },
    { name: "Credo", text: "Credo", meditation: "Preparação" },
    { name: "Pai-Nosso", text: "Pai", meditation: "Preparação" },
    { name: "Ave-Maria", text: "Ave", meditation: "Preparação" },
    { name: "Glória", text: "Glória", meditation: "Preparação" }
  ];
  const names = ["Primeiro", "Segundo", "Terceiro", "Quarto", "Quinto"];
  const mysteries = { gozosos: { items: names } };
  const meditations = { gozosos: names.map(name => "Meditação " + name) };
  const steps = window.buildRosarySteps(prayerSteps, mysteries, "gozosos", meditations);

  assert.equal(steps.length, 77);
  assert.equal(steps[0].kind, "preparation");
  assert.equal(steps[5].name, "Mistério 1 — Primeiro");
  assert.equal(steps[5].text, "Meditação Primeiro");
  assert.equal(steps[6].name, "Pai-Nosso");
  assert.equal(steps[7].name, "Ave-Maria · 1 de 10");
  assert.equal(steps[17].name, "Glória");
  assert.equal(steps[18].name, "Oração de Fátima");
  assert.equal(steps[75].name, "Salve-Rainha");
  assert.equal(steps[76].name, "Sinal da Cruz");
  assert.equal(steps[76].kind, "closing");
});

test("a reflexão mariana diária é fornecida por um módulo independente", () => {
  const source = fs.readFileSync(path.join(root, "js/mary-path-reflections.js"), "utf8");
  const window = {};
  vm.runInNewContext(source, { window, Date });
  assert.equal(typeof window.getMaryPathReflection, "function");

  const firstDay = window.getMaryPathReflection(new Date(2026, 0, 1));
  assert.equal(firstDay.reference, "LUCAS 1, 38");
  assert.equal(firstDay.title, "Um coração disponível");
  assert.ok(firstDay.dateLabel.length > 0);

  const eighthDay = window.getMaryPathReflection(new Date(2026, 0, 8));
  assert.equal(eighthDay.reference, "LUCAS 1, 38");
  assert.equal(eighthDay.title, "Um coração disponível");
});

test("os momentos do santuário estão num módulo independente", () => {
  const source = fs.readFileSync(path.join(root, "js/sanctuary-moments.js"), "utf8");
  const window = {};
  vm.runInNewContext(source, { window });
  assert.deepEqual(Object.keys(window.sanctuaryMoments).sort(), ["entrega", "gratidao", "silencio"]);
  assert.equal(window.sanctuaryMoments.silencio.label, "MOMENTO DE SILÊNCIO");
  assert.match(window.sanctuaryMoments.entrega.text, /Seja feita a vossa vontade/);
  assert.match(window.sanctuaryMoments.gratidao.text, /A minha alma glorifica o Senhor/);
});

test("todos os módulos JavaScript estão ligados ao HTML e à cache essencial", () => {
  const scriptPaths = [...html.matchAll(/<script\b[^>]*src=["'](\/js\/[^"']+\.js)["']/gi)]
    .map((match) => match[1]);
  const moduleFiles = fs.readdirSync(path.join(root, "js"))
    .filter((file) => file.endsWith(".js"))
    .map((file) => "/js/" + file)
    .sort();
  const serviceWorker = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  const coreShell = serviceWorker.match(/CORE_SHELL\s*=\s*\[([^\]]+)\]/)?.[1] || "";
  const cachedFiles = [...coreShell.matchAll(/["']([^"']+)["']/g)].map((match) => match[1]);

  assert.deepEqual([...scriptPaths].sort(), moduleFiles,
    "cada módulo deve ser carregado uma vez e não devem existir módulos órfãos");
  scriptPaths.forEach((script) => {
    assert.ok(cachedFiles.includes(script), script + " deve estar na cache essencial da PWA");
  });
  assert.ok(cachedFiles.includes("/js/bible-study.js"), "o estudo bíblico deve estar na cache essencial da PWA");
});


test("todos os módulos JavaScript independentes têm sintaxe válida", () => {
  const moduleDirectory = path.join(root, "js");
  const modules = fs.readdirSync(moduleDirectory).filter((file) => file.endsWith(".js"));
  assert.ok(modules.length > 0, "devem existir módulos JavaScript independentes");
  modules.forEach((file) => {
    const source = fs.readFileSync(path.join(moduleDirectory, file), "utf8");
    assert.doesNotThrow(
      () => new vm.Script(source, { filename: file }),
      file + " deve ter sintaxe JavaScript válida"
    );
  });
});

test("o runtime Node está limitado à versão principal validada no CI", () => {
  const packageJson = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  assert.equal(packageJson.engines.node, ">=22 <23");
});


test("o calendário valida o estado HTTP antes de interpretar o JSON", () => {
  const start = html.indexOf("async function loadDailySaint(");
  const end = html.indexOf("\n}\n", start);
  assert.ok(start >= 0 && end > start, "a função do calendário deve existir");
  const source = html.slice(start, end);
  const statusCheck = source.indexOf("if (!response.ok)");
  const jsonParse = source.indexOf("await response.json()");
  assert.ok(statusCheck >= 0 && jsonParse > statusCheck,
    "uma resposta HTTP de erro deve ser tratada antes de tentar interpretar JSON");
});


test("a liturgia valida a resposta HTTP antes de interpretar o JSON", () => {
  const start = html.indexOf("async function loadDailyLiturgy(");
  const end = html.indexOf("\n}\n", start);
  assert.ok(start >= 0 && end > start, "a função da liturgia deve existir");
  const source = html.slice(start, end);
  const statusCheck = source.indexOf("if (!response.ok)");
  const jsonParse = source.indexOf("await response.json()");
  assert.ok(statusCheck >= 0 && jsonParse > statusCheck,
    "uma resposta HTTP de erro deve ser tratada antes de tentar interpretar JSON");
});

test("o leitor da biblioteca oferece controlos de tamanho de texto persistentes", () => {
  const source = fs.readFileSync(path.join(root, "js/digital-library.js"), "utf8");
  assert.match(html, /id="digitalBookTextSmaller"/);
  assert.match(html, /id="digitalBookTextLarger"/);
  assert.match(html, /id="digitalBookTextReset"/);
  assert.match(source, /cm-library-reading-size/);
  assert.match(source, /MIN_READING_SIZE/);
  assert.match(source, /MAX_READING_SIZE/);
  assert.match(source, /setReadingSize\(getReadingSize\(\) \+ READING_SIZE_STEP\)/);
});

test("a biblioteca Leaflet só é carregada quando o mapa é solicitado", () => {
  assert.doesNotMatch(html, /<script\b[^>]*src=["'][^"']*leaflet/i,
    "Leaflet não deve bloquear o arranque da aplicação");
  const loader = html.indexOf("function loadChurchMapLibrary()");
  assert.ok(loader >= 0, "deve existir um carregador explícito do mapa");
  const end = html.indexOf("\n}", loader);
  const source = html.slice(loader, end);
  assert.match(source, /document\.createElement\(["']script["']\)/);
  assert.match(source, /leaflet@1\.9\.4\/dist\/leaflet\.js/);
});

test("os módulos são carregados antes do código principal da aplicação", () => {
  const appStart = html.indexOf("function initializeApp()");
  assert.ok(appStart >= 0, "deve existir o ponto de inicialização da aplicação");
  const moduleScripts = [...html.matchAll(/<script\b[^>]*src=["'](\/js\/[^"']+\.js)["'][^>]*><\/script>/gi)];
  assert.ok(moduleScripts.length > 0, "devem existir módulos JavaScript externos");
  moduleScripts.forEach((script) => {
    assert.ok(script.index < appStart,
      script[1] + " deve ser carregado antes do código principal, para evitar dependências indisponíveis no Safari");
  });
});

test("não existem funções globais duplicadas nos scripts incorporados", () => {
  const blocks = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter((match) => !/\bsrc\s*=/.test(match[1]))
    .map((match) => match[2])
    .filter((content) => content.trim());
  const names = blocks.flatMap((source) =>
    [...source.matchAll(/(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/g)]
      .map((match) => match[1])
  );
  const duplicates = names.filter((name, index) => names.indexOf(name) !== index);
  assert.deepEqual([...new Set(duplicates)], [],
    "cada função global deve ter uma única declaração");
});

test("o estudo bíblico começa em Génesis e segue a História da Salvação por ordem cronológica", () => {
  const source = fs.readFileSync(path.join(root, "js/bible-study.js"), "utf8");
  const window = {};
  vm.runInNewContext(source, { window, document: {} });
  assert.equal(typeof window.openBibleStudy, "function");
  assert.equal(typeof window.setBibleStudyMode, "function");
  assert.equal(typeof window.initBibleStudy, "function");
  assert.equal(typeof window.getBibleStudyCurriculum, "function");
  const stages = window.getBibleStudyCurriculum();
  assert.equal(stages.length, 8);
  assert.equal(stages[0].id, "origens");
  assert.deepEqual(Array.from(stages[0].studyIds), ["creation", "eden", "fall", "cain", "noah", "babel"]);
  assert.equal(stages[1].id, "patriarcas");
  assert.deepEqual(Array.from(stages[1].studyIds), ["abraham", "abraham-covenant", "hagar-ishmael", "isaac-binding", "isaac-life", "jacob", "joseph"]);
  assert.deepEqual(Array.from(stages[2].studyIds), ["moses", "moses-call", "moses-pharaoh", "passover", "sea-crossing", "wilderness-manna", "sinai-covenant", "golden-calf"]);
  assert.deepEqual(Array.from(stages[3].studyIds), ["joshua-jordan","jericho","judges-cycle","ruth","samuel-call","saul-monarchy","david-covenant","solomon-temple","psalm23"]);
  for (const title of ["Josué e a travessia do Jordão","Jericó e os relatos de conquista: ler com rigor","Os Juízes: infidelidade, crise e libertação","Rute: fidelidade, providência e cuidado","Samuel: aprender a escutar a voz de Deus","Saul e o nascimento da monarquia","David: unção, fragilidade e promessa","Salomão, a sabedoria e o Templo"]) {
    assert.ok(source.includes(title), "a etapa da Terra Prometida deve conter " + title);
  }
  for (const id of ["joshua-jordan","jericho","judges-cycle","ruth","samuel-call","saul-monarchy","david-covenant","solomon-temple"]) {
    const start = source.indexOf('{"id":"' + id + '"');
    const next = source.indexOf('{"id":"', start + 5);
    const lesson = source.slice(start, next < 0 ? source.length : next);
    assert.match(lesson, /"catechism":/, id + " deve incluir referências ao Catecismo");
    assert.ok(lesson.includes('"questions":['), id + " deve incluir perguntas de compreensão");
  }
  assert.match(source, /crónica militar moderna/);
  assert.match(source, /não pode usar este texto para legitimar guerras religiosas/);
  assert.match(source, /a Bíblia relata-os, mas relatá-los não significa aprová-los/);

  assert.deepEqual(Array.from(stages[4].studyIds), ["isaiah"]);
  assert.deepEqual(Array.from(stages[5].studyIds), ["cana", "beatitudes", "prodigal", "resurrection"]);
  assert.deepEqual(Array.from(stages[6].studyIds), []);
  assert.deepEqual(Array.from(stages[7].studyIds), []);
  for (const id of ["creation", "eden", "fall", "cain", "noah", "babel"]) {
    assert.ok(source.includes('id:"' + id + '"') || source.includes('"id":"' + id + '"'), "o percurso inicial deve conter o estudo " + id);
  }
  assert.match(source, /Catecismo da Igreja Católica/);
  assert.match(source, /Perguntas de compreensão/);
  assert.match(source, /Génesis 3, 15/);
  assert.match(source, /Génesis 9, 12–13/);
  assert.match(source, /Actos 2, 1–11/);
  assert.match(source, /Génesis 1, 1–31/);
  assert.match(source, /Abraão e a promessa de Deus/);
  assert.match(source, /A aliança e a promessa de uma descendência/);
  assert.match(source, /Sara, Agar, Ismael e Isaac/);
  assert.match(source, /A provação de Abraão e o dom de Isaac/);
  assert.match(source, /Isaac: receber e transmitir a promessa/);
  assert.match(source, /Jacob: conflito, conversão e bênção/);
  assert.match(source, /José do Egipto: sofrimento, providência e reconciliação/);
  for (const title of ["A opressão no Egipto e o clamor do povo","A vocação de Moisés e o nome de Deus","Moisés diante do faraó: confronto e libertação","A Páscoa: memória da libertação","A passagem pelo mar e o cântico de libertação","No deserto: o maná, a água e a confiança diária","O Sinai: a aliança e os Dez Mandamentos","O bezerro de ouro e a renovação da aliança"]) {
    assert.ok(source.includes(title), "a etapa do Êxodo deve conter " + title);
  }
  for (const id of ["moses","moses-call","moses-pharaoh","passover","sea-crossing","wilderness-manna","sinai-covenant","golden-calf"]) {
    const start = source.indexOf('{"id":"' + id + '"');
    const next = source.indexOf('{"id":"', start + 5);
    const lesson = source.slice(start, next < 0 ? source.length : next);
    assert.match(lesson, /"catechism":/, id + " deve incluir referências ao Catecismo");
    assert.match(lesson, /"questions":\[/, id + " deve incluir perguntas de compreensão");
  }
  assert.match(source, /a datação histórica exacta do Êxodo é objecto de debate académico/i);
  assert.match(source, /não são o preço da libertação/);

  for (const id of ["abraham", "abraham-covenant", "hagar-ishmael", "isaac-binding", "isaac-life", "jacob", "joseph"]) {
    assert.ok(source.includes('id:"' + id + '"'), "a etapa dos patriarcas deve conter " + id);
  }
  for (const id of ["abraham", "abraham-covenant", "hagar-ishmael", "isaac-binding", "isaac-life", "jacob", "joseph"]) {
    const start = source.indexOf('{id:"' + id + '"');
    const next = source.indexOf('{id:"', start + 5);
    const lesson = source.slice(start, next < 0 ? source.length : next);
    assert.match(lesson, /catechism:/, id + " deve incluir referências ao Catecismo");
    assert.match(lesson, /questions:\[/, id + " deve incluir perguntas de compreensão");
  }
  assert.match(source, /Catecismo da Igreja Católica, 2572/);
  assert.match(source, /Deus não quer que Abraão o mate/);
  assert.match(source, /Interpretação na fé católica/);
  assert.match(source, /Aplicação à vida cristã/);
  assert.match(source, /Misericórdia e perdão/);
});


test("a biografia de Plinio inclui estudo académico independente sobre TFP e Arautos", () => {
  const source = fs.readFileSync(path.join(root, "js/digital-library.js"), "utf8");
  assert.match(source, /Massimo Introvigne/);
  assert.match(source, /10\.5840\/asrr201683124/);
  assert.match(source, /interpretação académica específica/);
});

test("a Biblioteca reúne progresso e favoritos dos dois livros num painel único", () => {
  const source = fs.readFileSync(path.join(root, "js/digital-library.js"), "utf8");
  const storage = new Map([
    ["cm-library-progress-joao-cla-dias", "2"],
    ["cm-library-progress-plinio-correa-de-oliveira", "4"],
    ["cm-library-favorites-joao-cla-dias", "[0,2,999]"],
    ["cm-library-favorites-plinio-correa-de-oliveira", "[1,3]"]
  ]);
  const window = {};
  const localStorage = { getItem: key => storage.has(key) ? storage.get(key) : null, setItem: (key, value) => storage.set(key, value) };
  vm.runInNewContext(source, { window, document: {}, localStorage });
  const overview = window.getDigitalLibraryOverview();
  assert.equal(overview.length, 2);
  assert.equal(overview[0].progressIndex, 2);
  assert.equal(overview[0].favorites.length, 2);
  assert.equal(overview[1].progressIndex, 4);
  assert.deepEqual(Array.from(overview[1].favorites, item => item.index), [1, 3]);
  assert.match(source, /function renderLibraryDashboard/);
  assert.match(source, /digitalLibraryDashboard/);
  assert.match(source, /Continuar leitura/);
  assert.match(source, /Capítulos favoritos/);
});

test("a notificação diária do Evangelho tem preferências próprias e abre a liturgia", () => {
  assert.match(html, /id="dailyGospelEnabled"/);
  assert.match(html, /id="dailyGospelTime"/);
  assert.match(html, /function saveDailyGospelReminder\(\)/);
  assert.match(html, /daily_gospel_preferences/);
  assert.match(html, /pushManager\.subscribe/);
  assert.match(html, /applicationServerKey:prayerBase64UrlToBytes\(PRAYER_VAPID_PUBLIC_KEY\)/);
  assert.match(html, /requestedScreen === "liturgia"/);
  const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  assert.match(sw, /caminho-de-maria-shell-v43/);
  assert.match(sw, /notificationclick/);
});

test("a preferência diária do Evangelho não reutiliza o bloqueio diário dos lembretes de oração", () => {
  assert.match(html, /dailyGospelTime/);
  assert.match(html, /DAILY_GOSPEL_REMINDER_KEY/);
});

test("a Biblioteca Digital apresenta a biografia, guarda progresso e permite exportar EPUB e PDF", () => {
  const source = fs.readFileSync(path.join(root, "js/digital-library.js"), "utf8");
  const window = {};
  vm.runInNewContext(source, { window, document: {} });
  assert.equal(typeof window.initDigitalLibrary, "function");
  assert.equal(typeof window.openDigitalBook, "function");
  const books = window.getDigitalLibraryBooks();
  assert.equal(books.length, 2);
  assert.equal(books[1].id, "plinio-correa-de-oliveira");
  assert.equal(books[1].title, "Plinio Corrêa de Oliveira");
  assert.ok(books[1].chapters.length >= 10, "a segunda biografia deve incluir capítulos, cronologia e fontes");
  const plinioText = books[1].chapters.flatMap(chapter => chapter.paragraphs).join(" ");
  assert.match(plinioText, /não foi fundador nem cofundador dos Arautos/);
  assert.match(plinioText, /fundou em São Paulo a Sociedade Brasileira/);
  assert.match(plinioText, /Luiz Felipe Loureiro Foresti/);
  assert.match(plinioText, /Câmara dos Deputados/);
  assert.equal(books[0].id, "joao-cla-dias");
  assert.equal(books[0].title, "Mons. João Scognamiglio Clá Dias");
  assert.ok(books[0].chapters.length >= 10, "o eBook deve incluir capítulos, cronologia e fontes");
  assert.ok(books[0].chapters.every(chapter => chapter.paragraphs.length >= 2),
    "cada capítulo deve conter texto desenvolvido");
  const fullText = books[0].chapters.flatMap(chapter => chapter.paragraphs).join(" ");
  assert.match(fullText, /22 de Fevereiro de 2001/);
  assert.match(fullText, /visita apostólica/);
  assert.match(fullText, /27 de Novembro de 2026/);
  assert.match(fullText, /não foi cofundador dos Arautos/);
  assert.match(source, /application\/epub\+zip/);
  assert.match(source, /coverLoadPromise/);
  assert.match(source, /function getCoverPath\(\)/);
  assert.match(source, /coverXhtml/);
  assert.match(source, /Biografia histórica/);
  assert.match(source, /CAMINHO DE MARIA/);
  assert.match(source, /Pensamento, acção e legado/);
  assert.match(source, /epubButton\.disabled = !ready/);
  assert.match(source, /A PREPARAR EPUB/);
  assert.match(source, /if \(getCoverPath\(\) && \(!coverBytes \|\| !coverBytes\.length\)\)/);
  assert.match(source, /book\.epubIdentifier/);
  assert.match(source, /function openBook\(bookId\)/);
  assert.match(source, /digitalLibraryDashboard/);
  assert.match(source, /window\.print\(\)/);
  assert.match(source, /cm-library-progress-/);
  assert.match(html, /id="biblioteca"/);
  assert.match(html, /digital-library\.js/);
  assert.match(html, /DESCARREGAR EPUB/);
  assert.match(html, /GUARDAR EM PDF/);
});

test("a Biblioteca guarda favoritos de capítulos por livro e filtra índices inválidos", () => {
  const source = fs.readFileSync(path.join(root, "js/digital-library.js"), "utf8");
  const storage = new Map();
  const window = {};
  const localStorage = {
    getItem: key => storage.has(key) ? storage.get(key) : null,
    setItem: (key, value) => storage.set(key, value)
  };
  vm.runInNewContext(source, { window, document: {}, localStorage });
  assert.deepEqual(Array.from(window.getDigitalLibraryFavorites()), []);
  window.setDigitalLibraryFavorites([2, 0, 2, -1, 999, 1.5]);
  assert.deepEqual(Array.from(window.getDigitalLibraryFavorites()), [0, 2]);
  assert.equal(storage.get("cm-library-favorites-joao-cla-dias"), "[0,2]");
  window.setDigitalLibraryFavorites(null);
  assert.deepEqual(Array.from(window.getDigitalLibraryFavorites()), []);
  assert.equal(storage.get("cm-library-favorites-joao-cla-dias"), "[]");
  assert.match(source, /function renderLibraryDashboard/);
  assert.match(source, /Capítulos favoritos/);
  assert.match(source, /Abrir capítulo favorito/);
  assert.match(source, /renderLibraryDashboard\(catalog\)/);
  assert.match(source, /aria-pressed/);
  assert.match(source, /Guardar este capítulo nos favoritos/);
  assert.match(source, /Remover este capítulo dos favoritos/);
});
