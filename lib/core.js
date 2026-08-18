export const PACKAGE_NAME = "dsh-task-completion-alert";
export const DB_NAME = "dsh-task-completion-alert";
export const DB_VERSION = 1;

export function completionEdge(previousRunning, running) {
  return previousRunning === true && running === false;
}

export function isAudioFile(file) {
  if (!file || typeof file !== "object") return false;
  if (typeof file.type === "string" && file.type.startsWith("audio/")) return true;
  return typeof file.name === "string" && /\.(aac|flac|m4a|mp3|ogg|wav|webm)$/i.test(file.name);
}

export function alertMode(value) {
  return value === "rest" ? "rest" : "work";
}

export function audioSettings(value) {
  const source = value && typeof value === "object" ? value : {};
  const volume = Number(source.volume);
  return {
    enabled: source.enabled !== false,
    mode: alertMode(source.mode),
    volume: Number.isFinite(volume) ? Math.min(1, Math.max(0, volume)) : 0.8,
  };
}

export function displayFileName(name) {
  const value = typeof name === "string" ? name.trim() : "";
  return value.length > 80 ? value.slice(0, 77) + "..." : value;
}
