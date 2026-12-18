export function validUrl(value) {
  if (typeof value !== "string" || !/^https?:\/\//i.test(value) || /[\s\\]/.test(value)) return "";
  try {
    const u = new URL(value);
    return u.username || u.password || !u.hostname ? "" : u.href;
  } catch { return ""; }
}
export function linksOf(item) {
  const extra = Array.isArray(item.projectUrls) ? item.projectUrls : [];
  return [...new Set([item.projectUrl, ...extra].map(validUrl).filter(Boolean))];
}
export function linkFields(urls) {
  return {projectUrl: urls[0] || "", projectUrls: urls.slice(1)};
}
export function showLinks(card, item) {
  const urls = linksOf(item);
  if (!urls.length) return;
  const group = document.createElement("div");
  group.className = "project-destinations";
  urls.forEach((url,i) => {
    const link = document.createElement("a");
    link.href = url; link.target = "_blank"; link.rel = "noopener noreferrer ugc";
    link.title = url;
    link.textContent = (urls.length > 1 ? (i+1) + ". " : "") + new URL(url).host + " ↗";
    group.append(link);
  });
  card.append(group);
}
const rows = () => document.querySelector("#link-rows");
function add(value = "") {
  const row = document.createElement("div");
  row.className = "entry-row";
  const input = document.createElement("input");
  input.type = "url"; input.placeholder = "https://example.com/project";
  input.value = value; input.setAttribute("aria-label", "Project URL");
  input.oninput = () => input.setCustomValidity("");
  const remove = document.createElement("button");
  remove.type = "button"; remove.textContent = "Remove";
  remove.onclick = () => {
    if (rows().children.length === 1) { input.value = ""; input.setCustomValidity(""); input.focus(); }
    else { row.remove(); rows().querySelector("input").focus(); }
  };
  row.append(input, remove); rows().append(row); return input;
}
export function resetLinks(item = {}) {
  rows().replaceChildren();
  const links = linksOf(item);
  if (!links.length) add();
  else links.forEach(add);
  document.querySelector("#add-link").onclick = () => add().focus();
}
export function readLinks() {
  const urls = new Set();
  for (const input of rows().querySelectorAll("input")) {
    const text = input.value.trim();
    if (!text) continue;
    const url = validUrl(text);
    if (!url || url.length > 500) {
      input.setCustomValidity("Use a valid HTTP or HTTPS URL without credentials, up to 500 characters.");
      input.reportValidity(); return null;
    }
    urls.add(url);
  }
  return [...urls];
}
