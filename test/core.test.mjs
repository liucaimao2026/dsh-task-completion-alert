import assert from "node:assert/strict";
import test from "node:test";
import { alertMode, audioSettings, completionEdge, displayFileName, isAudioFile } from "../lib/core.js";

test("completionEdge only fires on running to idle", () => {
  assert.equal(completionEdge(undefined, false), false);
  assert.equal(completionEdge(false, false), false);
  assert.equal(completionEdge(true, true), false);
  assert.equal(completionEdge(true, false), true);
});

test("audio files accept MIME types and common extensions", () => {
  assert.equal(isAudioFile({ type: "audio/mpeg", name: "x.bin" }), true);
  assert.equal(isAudioFile({ type: "", name: "alert.MP3" }), true);
  assert.equal(isAudioFile({ type: "text/plain", name: "notes.txt" }), false);
});

test("audio settings are normalized into browser-safe values", () => {
  assert.equal(alertMode("rest"), "rest");
  assert.equal(alertMode("anything-else"), "work");
  assert.deepEqual(audioSettings({ enabled: false, mode: "rest", volume: 4 }), { enabled: false, mode: "rest", volume: 1 });
  assert.deepEqual(audioSettings({ volume: -1 }), { enabled: true, mode: "work", volume: 0 });
  assert.deepEqual(audioSettings(null), { enabled: true, mode: "work", volume: 0.8 });
});

test("display file names stay bounded", () => {
  assert.equal(displayFileName("  alert.mp3  "), "alert.mp3");
  assert.equal(displayFileName("x".repeat(100)).length, 80);
});
