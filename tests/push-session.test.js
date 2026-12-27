import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const source = fs.readFileSync("js/push-session.js", "utf8");

function setup({ serverFails = false } = {}) {
  const context = { console: { warn() {} }, setTimeout, clearTimeout };
  vm.runInNewContext(source, context);
  const calls = [];
  const data = new Map();
  let subscription = null;
  const make = () => ({
    endpoint: "https://push.example/abc",
    toJSON() { return { endpoint: this.endpoint }; },
    async unsubscribe() { calls.push("unsubscribe"); subscription = null; return true; }
  });
  subscription = make();
  const registration = { pushManager: {
    async getSubscription() { return subscription; },
    async subscribe() { calls.push("subscribe"); return (subscription = make()); }
  } };
  const args = {
    client: { functions: { async invoke(_, { body }) {
      calls.push(body.operation);
      return { error: serverFails ? new Error("offline") : null };
    } } },
    serviceWorker: { async getRegistration() { return registration; }, ready: Promise.resolve(registration) },
    storage: { getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), removeItem: k => data.delete(k) },
    userId: "user-a", permission: "granted", applicationServerKey: new Uint8Array(1)
  };
  return { api: context.PushSession, calls, args };
}

test("sair da conta retira o aparelho e voltar a entrar repõe-no", async () => {
  const { api, calls, args } = setup();
  await api.detach(args);
  assert.deepEqual(calls, ["unregister", "unsubscribe"]);
  assert.equal(await api.restore(args), true);
  assert.deepEqual(calls.slice(2), ["subscribe", "register"]);
});

test("outra conta não herda as notificações deste aparelho", async () => {
  const { api, calls, args } = setup();
  await api.detach(args);
  assert.equal(await api.restore({ ...args, userId: "user-b" }), false);
  assert.equal(calls.includes("register"), false);
});

test("sem ligação ao servidor, a subscrição é anulada na mesma", async () => {
  const { api, calls, args } = setup({ serverFails: true });
  await api.detach(args);
  assert.ok(calls.includes("unsubscribe"));
});
