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
