window.__ModuleLoader__.load({
  id: "dsh-task-completion-alert",
  factory: (require) => {
    const module = { exports: {} };
    const exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    const React = require("react");
    const { Button, Modal, StateDot, IconCheckOutline16, IconLoadingOutline16, IconPauseOutline16, IconPlayOutline16, IconWarningOutline16 } = require("@deepseek-ai/dsh-client-ui-primitives");
    const h = React.createElement;
    const { useEffect, useRef, useState } = React;
    const PACKAGE_NAME = "dsh-task-completion-alert";
    const DB_NAME = PACKAGE_NAME;
    const NS = "taskCompletionAlert";
    const zh = {
      tab: "完成提示", title: "任务完成提示", description: "任务结束后播放循环音乐，并等待确认后停止。", audio: "提示音频", noAudio: "尚未导入音频", import: "导入音频", replace: "更换音频", remove: "移除音频", test: "试听并启用播放", stopTest: "停止试听", enabled: "启用完成提示", volume: "音量", ready: "已准备", loading: "正在读取音频设置…", saved: "音频已保存到本机浏览器", blocked: "浏览器阻止了自动播放，请先点击“试听并启用播放”。", modalTitle: "任务已完成", modalText: "当前会话的任务已经结束。提示音乐会持续播放，确认后才会停止。", modalNoAudio: "任务已完成，但尚未配置提示音频。", confirmStop: "确认并关闭音乐", queued: "还有 {count} 个完成提示等待确认", session: "会话", currentSession: "当前会话", mode: "当前状态", working: "工作中", resting: "休息中", workingHint: "工作中不会播放完成提示。", restingHint: "休息中会在任务完成后播放提示。", statusOn: "休息中，提示已开启", statusOff: "提示已关闭", play: "播放", pause: "暂停", previewAlert: "测试完成提示", previewSession: "预览"
    };
    const en = {
      tab: "Completion alert", title: "Task completion alert", description: "Loop a sound when a task ends and wait for confirmation to stop it.", audio: "Alert audio", noAudio: "No audio imported", import: "Import audio", replace: "Replace audio", remove: "Remove audio", test: "Test and enable playback", stopTest: "Stop test", enabled: "Enable completion alerts", volume: "Volume", ready: "Ready", loading: "Loading audio settings…", saved: "Audio is saved in this browser", blocked: "Autoplay was blocked. Click “Test and enable playback” first.", modalTitle: "Task completed", modalText: "The current session task has finished. The alert sound will keep playing until you confirm.", modalNoAudio: "The task finished, but no alert audio is configured.", confirmStop: "Confirm and stop sound", queued: "{count} completion alerts are waiting", session: "Session", currentSession: "Current session", mode: "Current mode", working: "Working", resting: "Resting", workingHint: "Completion alerts stay silent while working.", restingHint: "Completion alerts play when a task finishes while resting.", statusOn: "Resting, alerts enabled", statusOff: "Alerts disabled", play: "Play", pause: "Pause", previewAlert: "Test completion alert", previewSession: "Preview"
    };
    const css = `
.tca_root{box-sizing:border-box;width:100%;max-width:760px;margin:0 auto;padding:18px 20px 112px;color:var(--dsw-alias-label-primary);letter-spacing:0}.tca_head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:18px}.tca_title{margin:0;font-size:18px;line-height:24px;font-weight:600}.tca_description{margin:4px 0 0;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}.tca_modeRow{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 14px;border-bottom:1px solid var(--dsw-alias-border-l3)}.tca_modeHint{margin-top:3px;color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:16px}.tca_segmented{display:flex;gap:2px;padding:2px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-layer-2)}.tca_segment{min-height:28px;padding:0 10px;border:0;border-radius:4px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;cursor:pointer}.tca_segment[aria-pressed=true]{background:var(--dsw-alias-bg-layer-1);box-shadow:0 1px 2px rgba(0,0,0,.12);color:var(--dsw-alias-label-primary);font-weight:600}.tca_segment:focus-visible{outline:2px solid var(--dsw-alias-state-info-primary);outline-offset:1px}.tca_panel{border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-1);overflow:hidden}.tca_row{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:56px;padding:12px 14px;border-bottom:1px solid var(--dsw-alias-border-l3)}.tca_row:last-child{border-bottom:0}.tca_label{font-size:13px;line-height:18px;font-weight:600}.tca_meta{margin-top:3px;color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tca_actions{display:flex;align-items:center;gap:8px;flex:none}.tca_fileInput{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}.tca_fileButton{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:30px;padding:0 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:12px;line-height:18px;cursor:pointer}.tca_fileButton:hover{background:var(--dsw-alias-interactive-bg-hover)}.tca_fileButton:focus-within{outline:2px solid var(--dsw-alias-state-info-primary);outline-offset:2px}.tca_player{box-sizing:border-box;display:grid;grid-template-columns:32px minmax(120px,1fr) auto;align-items:center;gap:10px;width:100%;max-width:440px;min-height:42px;padding:5px 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:7px;background:var(--dsw-alias-bg-layer-2)}.tca_audioElement{display:none}.tca_playButton{display:grid;place-items:center;width:30px;height:30px;padding:0;border:0;border-radius:6px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);cursor:pointer}.tca_playButton:hover{background:var(--dsw-alias-interactive-bg-hover)}.tca_playButton:focus-visible{outline:2px solid var(--dsw-alias-state-info-primary);outline-offset:1px}.tca_seek{-webkit-appearance:none;appearance:none;width:100%;height:4px;margin:0;border:0;border-radius:2px;background:linear-gradient(to right,var(--dsw-alias-state-info-primary) 0,var(--dsw-alias-state-info-primary) var(--tca-progress),var(--dsw-alias-bg-layer-3) var(--tca-progress),var(--dsw-alias-bg-layer-3) 100%);cursor:pointer}.tca_seek::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:13px;height:13px;border:2px solid var(--dsw-alias-bg-layer-1);border-radius:50%;background:var(--dsw-alias-state-info-primary);box-shadow:0 0 0 1px var(--dsw-alias-border-l1)}.tca_seek::-moz-range-thumb{width:10px;height:10px;border:2px solid var(--dsw-alias-bg-layer-1);border-radius:50%;background:var(--dsw-alias-state-info-primary)}.tca_time{min-width:72px;color:var(--dsw-alias-label-tertiary);font:11px/16px ui-monospace,SFMono-Regular,Consolas,monospace;text-align:right}.tca_range{width:140px;accent-color:var(--dsw-alias-state-info-primary)}.tca_check{display:inline-flex;align-items:center;gap:8px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;white-space:nowrap}.tca_check input{width:15px;height:15px;margin:0;accent-color:var(--dsw-alias-state-success-primary)}.tca_status{display:flex;align-items:center;gap:8px}.tca_statusText{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}.tca_notice{display:flex;align-items:flex-start;gap:8px;margin-top:12px;padding:9px 11px;border-left:3px solid var(--dsw-alias-state-warn-primary);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}.tca_modalDialog{box-sizing:border-box;width:min(460px,calc(100vw - 32px));max-width:460px;max-height:calc(100vh - 32px);overflow:auto}.tca_modalBody{box-sizing:border-box;width:100%;min-width:0;padding:28px 30px 22px;text-align:center;overflow-wrap:anywhere}.tca_modalIcon{display:grid;place-items:center;width:40px;height:40px;margin:0 auto 12px;border-radius:50%;background:var(--dsw-alias-state-success-secondary);color:var(--dsw-alias-state-success-primary)}.tca_modalTitle{margin:0;font-size:18px;line-height:24px;font-weight:600}.tca_modalText{max-width:370px;margin:8px auto 0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px;white-space:normal;overflow-wrap:anywhere}.tca_modalMeta{max-width:370px;margin:12px auto 0;color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:16px;white-space:normal;overflow-wrap:anywhere}.tca_modalFooter{display:flex;justify-content:center;padding:0 24px 22px}.tca_modalWarning{display:flex;align-items:flex-start;gap:7px;margin-top:12px;text-align:left;color:var(--dsw-alias-state-warn-primary);font-size:11px;line-height:16px}@media(max-width:640px){.tca_root{padding:12px 12px 100px}.tca_modeRow{align-items:flex-start;flex-direction:column}.tca_segmented{width:100%}.tca_segment{flex:1}.tca_row{align-items:flex-start;flex-direction:column;gap:10px}.tca_actions{width:100%;justify-content:flex-start;flex-wrap:wrap}.tca_player{max-width:none;grid-template-columns:32px minmax(80px,1fr) auto}.tca_modalBody{min-width:0;padding:24px 20px 20px}.tca_modalFooter{padding:0 16px 18px}.tca_modalFooter button{width:100%}}
`;
    function interpolate(value, params) { return value.replace(/\\{(\\w+)\\}/g, (_, key) => String(params[key] ?? "")); }
    function makeStore() {
      let state = { ready: false, enabled: true, mode: "work", volume: 0.8, fileName: "", hasAudio: false, autoplayBlocked: false, testing: false };
      let blob, dbPromise, objectUrl, playback, testPlayback;
      const listeners = new Set();
      const notify = () => listeners.forEach((listener) => listener());
      const patch = (value) => { state = { ...state, ...value }; notify(); };
      const openDb = () => {
        if (typeof indexedDB === "undefined") return Promise.reject(new Error("IndexedDB unavailable"));
        if (dbPromise) return dbPromise;
        dbPromise = new Promise((resolve, reject) => { const req = indexedDB.open(DB_NAME, 1); req.onupgradeneeded = () => { const db = req.result; if (!db.objectStoreNames.contains("settings")) db.createObjectStore("settings"); if (!db.objectStoreNames.contains("audio")) db.createObjectStore("audio"); }; req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error); });
        return dbPromise;
      };
      const request = async (store, mode, operation) => { const db = await openDb(); return new Promise((resolve, reject) => { const req = operation(db.transaction(store, mode).objectStore(store)); req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error); }); };
      const read = (store, key) => request(store, "readonly", (objectStore) => objectStore.get(key));
      const write = (store, key, value) => request(store, "readwrite", (objectStore) => objectStore.put(value, key));
      const remove = (store, key) => request(store, "readwrite", (objectStore) => objectStore.delete(key));
      const stop = (audio) => { if (audio) { audio.pause(); audio.currentTime = 0; } };
      const revoke = () => { if (objectUrl) URL.revokeObjectURL(objectUrl); objectUrl = undefined; };
      const url = () => { if (!blob) return undefined; if (!objectUrl) objectUrl = URL.createObjectURL(blob); return objectUrl; };
      return {
        getSnapshot: () => state,
        getUrl: url,
        subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
        async load() { try { const [settings, audio] = await Promise.all([read("settings", "config"), read("audio", "file")]); const volume = Number(settings?.volume); blob = audio?.blob; patch({ ready: true, enabled: settings?.enabled !== false, mode: settings?.mode === "rest" ? "rest" : "work", volume: Number.isFinite(volume) ? Math.min(1, Math.max(0, volume)) : 0.8, fileName: audio?.name || "", hasAudio: Boolean(blob) }); } catch { patch({ ready: true }); } },
        async setFile(file) { if (!file || !(file.type || "").startsWith("audio/")) throw new Error("audio file required"); await write("audio", "file", { blob: file, name: file.name, type: file.type, size: file.size }); blob = file; revoke(); patch({ fileName: file.name, hasAudio: true, autoplayBlocked: false }); },
        async clearFile() { await remove("audio", "file"); stop(playback); stop(testPlayback); playback = undefined; testPlayback = undefined; revoke(); patch({ fileName: "", hasAudio: false, testing: false }); },
        async setEnabled(enabled) { await write("settings", "config", { enabled: Boolean(enabled), mode: state.mode, volume: state.volume }); patch({ enabled: Boolean(enabled) }); },
        async setMode(mode) { const value = mode === "rest" ? "rest" : "work"; await write("settings", "config", { enabled: state.enabled, mode: value, volume: state.volume }); patch({ mode: value }); },
        async setVolume(volume) { const value = Math.min(1, Math.max(0, Number(volume))); await write("settings", "config", { enabled: state.enabled, mode: state.mode, volume: value }); if (playback) playback.volume = value; if (testPlayback) testPlayback.volume = value; patch({ volume: value }); },
        async startTest() { if (!blob) return false; stop(testPlayback); const audio = new Audio(url()); audio.loop = true; audio.volume = state.volume; testPlayback = audio; try { await audio.play(); patch({ testing: true, autoplayBlocked: false }); return true; } catch { testPlayback = undefined; patch({ testing: false, autoplayBlocked: true }); return false; } },
        stopTest() { stop(testPlayback); testPlayback = undefined; patch({ testing: false }); },
        markPlaybackEnabled() { patch({ autoplayBlocked: false }); },
        isArmed() { return state.enabled && state.mode === "rest"; },
        async playCompletion() { stop(playback); stop(testPlayback); playback = undefined; testPlayback = undefined; if (!state.enabled || state.mode !== "rest" || !blob) return false; const audio = new Audio(url()); audio.loop = true; audio.volume = state.volume; playback = audio; try { await audio.play(); patch({ autoplayBlocked: false }); return true; } catch { playback = undefined; patch({ autoplayBlocked: true }); return false; } },
        stopPlayback() { stop(playback); playback = undefined; },
      };
    }
    const audioStore = makeStore();
    function makeBus() { let active; let nextId = 1; const queue = []; const listeners = new Set(); const notify = () => listeners.forEach((listener) => listener()); const activate = () => { if (!active && queue.length) { active = queue.shift(); void audioStore.playCompletion(); notify(); } }; return { getCurrent: () => active, getQueuedCount: () => queue.length, subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); }, enqueue(target) { const source = target && typeof target === "object" ? target : { sessionId: target }; const sessionId = typeof source.sessionId === "string" && source.sessionId.trim() ? source.sessionId : "current"; const label = typeof source.label === "string" && source.label.trim() ? source.label.trim() : undefined; queue.push({ id: nextId++, sessionId, label, at: Date.now() }); activate(); notify(); }, acknowledge() { audioStore.stopPlayback(); active = undefined; activate(); notify(); } }; }
    const completionBus = makeBus();
    function useChanged(store) { const [, setVersion] = useState(0); useEffect(() => store.subscribe(() => setVersion((value) => value + 1)), [store]); return store.getSnapshot(); }
    function formatTime(value) {
      if (!Number.isFinite(value) || value < 0) return "0:00";
      const minutes = Math.floor(value / 60);
      const seconds = Math.floor(value % 60).toString().padStart(2, "0");
      return minutes + ":" + seconds;
    }
    function CustomAudioPlayer({ src, t }) {
      const audioRef = useRef(null);
      const [playing, setPlaying] = useState(false);
      const [current, setCurrent] = useState(0);
      const [duration, setDuration] = useState(0);
      useEffect(() => {
        setPlaying(false);
        setCurrent(0);
        setDuration(0);
        audioRef.current?.pause();
      }, [src]);
      const toggle = async () => {
        const audio = audioRef.current;
        if (!audio) return;
        if (audio.paused) {
          try { await audio.play(); audioStore.markPlaybackEnabled(); setPlaying(true); } catch { setPlaying(false); }
        } else {
          audio.pause();
          setPlaying(false);
        }
      };
      const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;
      return h("div", { className: "tca_player" },
        h("audio", { ref: audioRef, className: "tca_audioElement", src, preload: "metadata", onLoadedMetadata: (event) => setDuration(event.currentTarget.duration || 0), onTimeUpdate: (event) => setCurrent(event.currentTarget.currentTime || 0), onEnded: () => setPlaying(false) }),
        h("button", { type: "button", className: "tca_playButton", "aria-label": playing ? t("pause") : t("play"), onClick: toggle }, playing ? h(IconPauseOutline16, { size: 16 }) : h(IconPlayOutline16, { size: 16 })),
        h("input", { className: "tca_seek", type: "range", min: 0, max: duration || 1, step: 0.1, value: Math.min(current, duration || 0), style: { "--tca-progress": progress + "%" }, "aria-label": t("audio"), onChange: (event) => { const value = Number(event.target.value); if (audioRef.current) audioRef.current.currentTime = value; setCurrent(value); } }),
        h("span", { className: "tca_time" }, formatTime(current) + " / " + formatTime(duration)),
      );
    }
    function AlertSettingsView({ t }) {
      const state = useChanged(audioStore);
      const inputRef = useRef(null);
      const onFile = async (event) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;
        try { await audioStore.setFile(file); } catch {}
      };
      const modeRow = h("div", { className: "tca_modeRow" },
        h("div", null, h("div", { className: "tca_label" }, t("mode")), h("div", { className: "tca_modeHint" }, state.mode === "rest" ? t("restingHint") : t("workingHint"))),
        h("div", { className: "tca_segmented", role: "group", "aria-label": t("mode") },
          h("button", { type: "button", className: "tca_segment", "aria-pressed": state.mode === "work", onClick: () => void audioStore.setMode("work") }, t("working")),
          h("button", { type: "button", className: "tca_segment", "aria-pressed": state.mode === "rest", onClick: () => void audioStore.setMode("rest") }, t("resting")),
        ),
      );
      const fileRow = h("div", { className: "tca_row" },
        h("div", null,
          h("div", { className: "tca_label" }, t("audio")),
          h("div", { className: "tca_meta", title: state.fileName || t("noAudio") }, state.fileName || t("noAudio")),
        ),
        h("div", { className: "tca_actions" },
          h("label", { className: "tca_fileButton" }, state.hasAudio ? t("replace") : t("import"), h("input", { ref: inputRef, className: "tca_fileInput", type: "file", accept: "audio/*", onChange: onFile })),
          state.hasAudio && h(Button, { size: "sm", variant: "outline", onClick: () => audioStore.clearFile() }, t("remove")),
        ),
      );
      const playbackRow = state.hasAudio && h("div", { className: "tca_row" },
        h(CustomAudioPlayer, { src: audioStore.getUrl(), t }),
      );
      const optionsRow = h("div", { className: "tca_row" },
        h("label", { className: "tca_check" }, h("input", { type: "checkbox", checked: state.enabled, onChange: (event) => void audioStore.setEnabled(event.target.checked) }), t("enabled")),
        h("div", { className: "tca_actions" },
          h("label", { className: "tca_check" }, h("span", null, t("volume")), h("input", { className: "tca_range", type: "range", min: 0, max: 1, step: 0.05, value: state.volume, onChange: (event) => void audioStore.setVolume(event.target.value) })),
          h(Button, { size: "sm", variant: "outline", onClick: () => completionBus.enqueue({ sessionId: "preview", label: t("previewSession") }) }, t("previewAlert")),
        ),
      );
      const header = h("div", { className: "tca_head" },
        h("div", null, h("h2", { className: "tca_title" }, t("title")), h("p", { className: "tca_description" }, t("description"))),
        h("div", { className: "tca_status" }, h(StateDot, { state: state.enabled && state.mode === "rest" ? "done" : "warning" }), h("span", { className: "tca_statusText" }, state.enabled && state.mode === "rest" ? t("statusOn") : t("statusOff"))),
      );
      return h("main", { className: "tca_root" },
        header,
        h("div", { className: "tca_panel" }, modeRow, fileRow, playbackRow, optionsRow),
        state.autoplayBlocked && h("div", { className: "tca_notice", role: "alert" }, h(IconWarningOutline16, { size: 16 }), t("blocked")),
        state.ready && h("div", { className: "tca_notice", style: { borderLeftColor: "var(--dsw-alias-state-success-primary)" } }, h(IconCheckOutline16, { size: 16 }), state.hasAudio ? t("saved") : t("noAudio")),
        !state.ready && h("div", { className: "tca_notice" }, h(IconLoadingOutline16, { size: 16 }), t("loading")),
      );
    }
    function displaySessionId(value, t, label) {
      if (typeof label === "string" && label.trim()) return label.trim();
      if (typeof value !== "string" || !value.trim()) return t("currentSession");
      if (value === "preview") return t("previewSession");
      if (value.startsWith("session-") && value.length > 16) return "session-…" + value.slice(-8);
      return value.slice(0, 12);
    }
    function CompletionAlertController({ t }) {
      const [, setVersion] = useState(0); useEffect(() => { const update = () => setVersion((value) => value + 1); const a = completionBus.subscribe(update); const b = audioStore.subscribe(update); return () => { a(); b(); }; }, []);
      const current = completionBus.getCurrent(); const audio = audioStore.getSnapshot(); const queued = completionBus.getQueuedCount();
      return h(Modal, { open: Boolean(current), onClose: () => {}, title: t("modalTitle"), closeLabel: t("confirmStop"), className: "tca_modalDialog", headless: true }, h("div", { className: "tca_modalBody" }, h("div", { className: "tca_modalIcon" }, h(IconCheckOutline16, { size: 22 })), h("h2", { className: "tca_modalTitle" }, t("modalTitle")), h("p", { className: "tca_modalText" }, audio.hasAudio ? t("modalText") : t("modalNoAudio")), current && h("p", { className: "tca_modalMeta" }, t("session") + ": " + displaySessionId(current.sessionId, t, current.label)), queued > 0 && h("p", { className: "tca_modalMeta" }, interpolate(t("queued"), { count: queued })), audio.autoplayBlocked && h("div", { className: "tca_modalWarning" }, h(IconWarningOutline16, { size: 15 }), t("blocked"))), h("div", { className: "tca_modalFooter" }, h(Button, { variant: "primary", onClick: () => completionBus.acknowledge() }, t("confirmStop"))));
    }
    const inject = ["slots", "sessions", "locale"];
    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), "completion-alert: dictionaries");
      ctx.effect(() => { if (typeof document === "undefined") return undefined; if (document.querySelector('style[data-plugin-css="dsh-task-completion-alert"]')) return undefined; const tag = document.createElement("style"); tag.dataset.plugin = PACKAGE_NAME; tag.dataset.pluginCss = PACKAGE_NAME; tag.textContent = css; document.head.appendChild(tag); return () => tag.remove(); }, "completion-alert: styles");
      ctx.effect(() => { void audioStore.load(); return () => {}; }, "completion-alert: audio storage");
      ctx.effect(() => { const previous = new Map(); const observe = () => { const snapshot = ctx.sessions.list.getSnapshot(); for (const [sessionId, summary] of Object.entries(snapshot.byId)) { const running = summary.running === true; if (previous.get(sessionId) === true && !running && audioStore.isArmed()) completionBus.enqueue({ sessionId, label: summary.displayTitle || summary.title }); previous.set(sessionId, running); } for (const sessionId of previous.keys()) if (!snapshot.byId[sessionId]) previous.delete(sessionId); }; observe(); return ctx.sessions.list.subscribe(observe); }, "completion-alert: completion watcher");
      const t = ctx.locale.bind(NS);
      ctx.slots.inject("conversation.view", () => ctx.slots.register({ name: "conversation.view", id: "completion-alert", order: 30, locale: NS, label: () => t("tab"), inject: () => ({ t }) }, AlertSettingsView));
      ctx.slots.inject("conversation.session.header.actions", () => ctx.slots.register({ name: "conversation.session.header.actions", id: "completion-alert-controller", order: 1000, locale: NS, inject: () => ({ t }) }, CompletionAlertController));
    }
    exports.apply = apply;
    exports.inject = inject;
    exports.completionBus = completionBus;
    exports.displaySessionId = displaySessionId;
    return module.exports;
  },
});
