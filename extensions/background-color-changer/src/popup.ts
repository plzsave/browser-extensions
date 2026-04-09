import browser from "webextension-polyfill";

async function changeBackgroundColor(color: string): Promise<void> {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (!tab.id) return;

  await browser.scripting.executeScript({
    target: { tabId: tab.id },
    func: (color: string) => {
      document.body.style.backgroundColor = color;
    },
    args: [color],
  });
}

async function resetBackgroundColor(): Promise<void> {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (!tab.id) return;

  await browser.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      document.body.style.backgroundColor = "";
    },
  });
}

document.querySelectorAll<HTMLButtonElement>("button[data-color]").forEach((button) => {
  button.addEventListener("click", () => {
    const color = button.dataset.color;
    if (color) changeBackgroundColor(color);
  });
});

document.getElementById("reset")?.addEventListener("click", resetBackgroundColor);
