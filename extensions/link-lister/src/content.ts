import browser from "webextension-polyfill";

type Message = {
  type: "GET_LINKS";
};

type Link = {
  text: string;
  url: string;
};

type Response = {
  links: Link[];
};

browser.runtime.onMessage.addListener((message: unknown): Promise<Response> => {
  const msg = message as Message;
  if (msg.type !== "GET_LINKS") return Promise.resolve({ links: [] });

  const anchors = document.querySelectorAll<HTMLAnchorElement>("a[href]");
  const links: Link[] = Array.from(anchors)
    .map((a) => ({
      text: a.textContent?.trim() || a.href,
      url: a.href,
    }))
    .filter((link) => link.url.startsWith("http"));

  return Promise.resolve({ links });
});
