// Notificações push ligadas à sessão: sair da conta retira este aparelho; voltar a entrar repõe-no.
(function (root) {
  const RESTORE_KEY = "caminhoMariaPushRestoreV1";
  const ACCOUNT_KEYS = ["caminhoMariaPrayerReminderV1", "caminhoMariaDailyGospelReminderV1"];
  let restoring = false;

  function withTimeout(promise, ms) {
    let timer;
    const limit = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error("timeout")), ms); });
    return Promise.race([promise, limit]).finally(() => clearTimeout(timer));
  }

  async function detach({ client, serviceWorker, storage, userId, timeoutMs = 5000 }) {
    try {
      const registration = serviceWorker && await withTimeout(serviceWorker.getRegistration(), timeoutMs);
      const subscription = registration && await withTimeout(registration.pushManager.getSubscription(), timeoutMs);
      if (subscription) {
        storage.setItem(RESTORE_KEY, userId);
        try {
          const { error } = await withTimeout(client.functions.invoke("register-push", {
            body: { operation: "unregister", endpoint: subscription.endpoint }
          }), timeoutMs);
          if (error) throw error;
        } catch (error) {
          // Sem servidor, anular a subscrição no aparelho chega: o envio seguinte falha e o registo é apagado.
          console.warn("Não foi possível remover o registo no servidor.", error);
        }
        await withTimeout(subscription.unsubscribe(), timeoutMs);
      }
    } catch (error) {
      console.warn("Não foi possível desligar as notificações deste aparelho.", error);
    }
  }

  function clearAccountPreferences(storage) {
    ACCOUNT_KEYS.forEach(key => storage.removeItem(key));
  }

  async function restore({ client, serviceWorker, storage, userId, permission, applicationServerKey }) {
    if (restoring || !serviceWorker || permission !== "granted" || storage.getItem(RESTORE_KEY) !== userId) return false;
    restoring = true;
    try {
      const registration = await serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription()
        || await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey });
      const { error } = await client.functions.invoke("register-push", {
        body: { operation: "register", subscription: subscription.toJSON() }
      });
      if (error) throw error;
      storage.removeItem(RESTORE_KEY);
      return true;
    } catch (error) {
      console.warn("Não foi possível repor as notificações neste aparelho.", error);
      return false;
    } finally {
      restoring = false;
    }
  }

  root.PushSession = { detach, restore, clearAccountPreferences };
})(globalThis);
