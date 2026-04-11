import browser from "webextension-polyfill";

type Link = {
  text: string;
  url: string;
};

type Response = {
  links: Link[];
};

const PAGE_SIZE = 50;

let allLinks: Link[] = [];
let filteredLinks: Link[] = [];
let currentPage = 0;

const listEl = document.getElementById("list")!;
const countEl = document.getElementById("count")!;
const pageInfoEl = document.getElementById("page-info")!;
const prevBtn = document.getElementById("prev") as HTMLButtonElement;
const nextBtn = document.getElementById("next") as HTMLButtonElement;
const searchEl = document.getElementById("search") as HTMLInputElement;

function render(): void {
  const totalPages = Math.max(1, Math.ceil(filteredLinks.length / PAGE_SIZE));
  const start = currentPage * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const pageLinks = filteredLinks.slice(start, end);

  countEl.textContent = `${filteredLinks.length}件`;
  pageInfoEl.textContent = `${currentPage + 1} / ${totalPages}`;
  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage >= totalPages - 1;

  listEl.innerHTML = "";

  if (filteredLinks.length === 0) {
    const empty = document.createElement("div");
    empty.id = "empty";
    empty.textContent = "リンクが見つかりませんでした";
    listEl.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  pageLinks.forEach((link) => {
    const item = document.createElement("div");
    item.className = "link-item";

    const text = document.createElement("div");
    text.className = "link-text";
    text.textContent = link.text;

    const url = document.createElement("a");
    url.className = "link-url";
    url.href = link.url;
    url.target = "_blank";
    url.textContent = link.url;

    item.appendChild(text);
    item.appendChild(url);
    fragment.appendChild(item);
  });

  listEl.appendChild(fragment);
  listEl.scrollTop = 0;
}

function applyFilter(query: string): void {
  const q = query.toLowerCase();
  filteredLinks = q
    ? allLinks.filter(
        (link) =>
          link.text.toLowerCase().includes(q) ||
          link.url.toLowerCase().includes(q)
      )
    : allLinks;
  currentPage = 0;
  render();
}

prevBtn.addEventListener("click", () => {
  if (currentPage > 0) {
    currentPage--;
    render();
  }
});

nextBtn.addEventListener("click", () => {
  const totalPages = Math.ceil(filteredLinks.length / PAGE_SIZE);
  if (currentPage < totalPages - 1) {
    currentPage++;
    render();
  }
});

searchEl.addEventListener("input", () => {
  applyFilter(searchEl.value);
});

async function getLinks(): Promise<void> {
  listEl.innerHTML = `<div id="empty">読み込み中...</div>`;

  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (!tab.id) return;

  const response = (await browser.tabs.sendMessage(tab.id, {
    type: "GET_LINKS",
  })) as Response;

  // URLで重複を除去
  const seen = new Set<string>();
  allLinks = response.links.filter((link) => {
    if (seen.has(link.url)) return false;
    seen.add(link.url);
    return true;
  });

  filteredLinks = allLinks;
  render();
}


getLinks();
