import assert from "node:assert/strict";
import test from "node:test";

function loadClient() {
  let definition;
  globalThis.window = { __ModuleLoader__: { load(value) { definition = value; } } };
  globalThis.React = {
    createElement: (...args) => ({ args }),
    useEffect: (fn) => { fn(); },
    useRef: () => ({ current: null }),
    useState: (value) => [value, () => {}],
  };
  globalThis.document = undefined;
  return import("../lib/client.js?test=" + Date.now()).then(() => definition.factory((id) => {
    if (id === "react") return globalThis.React;
    if (id === "@deepseek-ai/dsh-client-ui-primitives") return {
      Button() {}, Modal() {}, StateDot() {}, IconCheckOutline16() {}, IconLoadingOutline16() {}, IconPauseOutline16() {}, IconPlayOutline16() {}, IconWarningOutline16() {},
    };
    throw new Error("unexpected import " + id);
  }));
}

test("client registers top completion tab and header controller", async () => {
  const plugin = await loadClient();
  const injected = [];
  const registrations = [];
  const list = { getSnapshot: () => ({ byId: {} }), subscribe: () => () => {} };
  const ctx = {
    effect(effect) { effect(); },
    locale: { register() {}, bind: () => (key) => key },
    sessions: { list },
    slots: {
      inject(name, callback) { injected.push({ name, callback }); },
      register(config, component) { registrations.push({ config, component }); return () => {}; },
    },
  };
  plugin.apply(ctx);
  assert.deepEqual(plugin.inject, ["slots", "sessions", "locale"]);
  assert.deepEqual(injected.map((entry) => entry.name), ["conversation.view", "conversation.session.header.actions"]);
  injected.forEach((entry) => entry.callback());
  assert.deepEqual(registrations.map((entry) => [entry.config.id, entry.config.order]), [
    ["completion-alert", 30],
    ["completion-alert-controller", 1000],
  ]);
  const t = (key) => ({ currentSession: "当前会话", previewSession: "预览" }[key] || key);
  assert.equal(plugin.displaySessionId(undefined, t), "当前会话");
  assert.equal(plugin.displaySessionId("preview", t), "预览");
  assert.equal(plugin.displaySessionId("session-1234567890", t), "session-…34567890");
  assert.equal(plugin.displaySessionId("1234567890", t), "1234567890");
  assert.equal(plugin.displaySessionId("session-1234567890", t, "如何给harness做插件"), "如何给harness做插件");
  delete globalThis.window;
  delete globalThis.React;
});
