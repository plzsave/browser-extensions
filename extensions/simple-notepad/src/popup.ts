import browser from "webextension-polyfill";

const noteEl = document.getElementById("note") as HTMLTextAreaElement;
const statusEl = document.getElementById("status")!;

const STORAGE_KEY = "note";
let saveTimer: ReturnType<typeof setTimeout> | null = null;

async function load(): Promise<void> {
  const result = await browser.storage.sync.get(STORAGE_KEY);
  noteEl.value = (result[STORAGE_KEY] as string) ?? "";
}

async function save(): Promise<void> {
  await browser.storage.sync.set({ [STORAGE_KEY]: noteEl.value });
  statusEl.textContent = "保存済み";
}

noteEl.addEventListener("input", () => {
  statusEl.textContent = "保存中...";

  // 入力が止まってから500ms後に保存（連続入力中は保存を遅らせる）
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(save, 500);
});

load();
