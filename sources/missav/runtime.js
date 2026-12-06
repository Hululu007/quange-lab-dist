let $as0 = "https://missav.ai";
let $as1 = ["https://missav.ai", "https://missav.ws", "https://missav.live", "https://missav.fans", "https://missav.media"];
let $as2 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36";
let $as3 = "MissAV";
let $as4 = /^[a-z0-9][a-z0-9._-]{0,127}$/;
let $as5 = /[?&]page=([0-9]{1,7})/;
let $as6 = /https?:\/\/[^\s"'<>\\]+\.m3u8[^\s"'<>\\]*/g;
let $as7 = new RegExp("eval\\(function\\(p,a,c,k,e,d\\)\\{.*?\\}\\('((?:[^'\\\\]|\\\\.)*)',([0-9]+),([0-9]+),'((?:[^'\\\\]|\\\\.)*)'\\.split\\('\\|'\\)", "gs");
let $as8 = ["cn", "en", "ja", "ko", "ms", "th", "tw"];
let $as9 = ["new", "release", "genres", "actresses", "makers", "search", "vip", "site", "playlists", "saved", "login", "logout", "register", "today-hot", "weekly-hot", "monthly-hot", "chinese-subtitle", "english-subtitle", "uncensored-leak", "vr", "articles", "about", "terms", "privacy", "dmca", "contact", "random", "ranking", "rankings", "actresses-ranking"];
function truncate(text, limit) {
  let $as10 = text.trim();
  let $as11 = Array.from($as10);
  return $as11.length <= limit ? $as10 : $as11.slice(0, limit).join("") + "...";
}
function firstNonEmpty(...values) {
  for (let $as12 of values) {
    if (typeof $as12 === "string" && $as12.trim() !== "") {
      return $as12.trim();
    }
  }
  return "";
}
function pad2(value) {
  return value < 10 ? "0" + value : String(value);
}
function normalizeDate(text) {
  let $as13 = String(text).trim().match(/\d{4}-\d{1,2}-\d{1,2}/g) || [];
  for (let $as14 of $as13) {
    let [$as15, $as16, $as17] = $as14.split("-").map(part => parseInt(part, 10));
    if ($as15 >= 2e3 && $as15 <= 2100 && $as16 >= 1 && $as16 <= 12 && $as17 >= 1 && $as17 <= 31) {
      return $as15 + "-" + pad2($as16) + "-" + pad2($as17);
    }
  }
  return "";
}
function validDate(date) {
  let [$as18, $as19, $as20] = date.split("-").map(part => parseInt(part, 10));
  let $as21 = new Date(Date.UTC($as18, $as19 - 1, $as20));
  return $as21.getUTCFullYear() === $as18 && $as21.getUTCMonth() === $as19 - 1 && $as21.getUTCDate() === $as20;
}
function releaseDate(value) {
  value = String(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/i.test(value)) {
    let $as23 = Date.parse(value.replace(/(\.\d{3})\d+/, "$1"));
    if (!isNaN($as23)) {
      let $as24 = new Date($as23 + 8 * 3600 * 1e3);
      value = $as24.getUTCFullYear() + "-" + pad2($as24.getUTCMonth() + 1) + "-" + pad2($as24.getUTCDate());
    }
  }
  let $as22 = normalizeDate(value);
  return $as22 !== "" && validDate($as22) ? $as22 : "";
}
function parseAddress(raw) {
  try {
    return host.parseUrl(raw);
  } catch ($as25) {
    return null;
  }
}
function htmlUnescape(text) {
  let $as26 = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: "\xA0"
  };
  return text.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (entity, body) => {
    if (body[0] === "#") {
      let $as27 = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return $as27 > 0 && $as27 <= 1114111 ? String.fromCodePoint($as27) : entity;
    }
    return Reflect.apply(Object.prototype.hasOwnProperty, $as26, [body]) ? $as26[body] : entity;
  });
}
function resolveUrl(base, ref) {
  ref = htmlUnescape(String(ref || "")).trim();
  if (ref === "") {
    return "";
  }
  ref = ref.replace(/\\\//g, "/");
  if (ref.startsWith("//")) {
    return "https:" + ref;
  }
  let $as28 = parseAddress(ref);
  if (!$as28) {
    return ref;
  }
  let $as29 = $as28.href;
  if ($as28.scheme === "") {
    try {
      $as29 = host.resolveUrl(base, ref);
    } catch ($as30) {
      return ref;
    }
  }
  return $as29.replace(/^http:/, "https:");
}
function pathEscape(text) {
  let $as31 = {
    "%24": "$",
    "%26": "&",
    "%2B": "+",
    "%2C": ",",
    "%3A": ":",
    "%3B": ";",
    "%3D": "=",
    "%40": "@"
  };
  return encodeURIComponent(text).replace(/[!'()*]/g, character => "%" + character.charCodeAt(0).toString(16).toUpperCase()).replace(/%(?:24|26|2B|2C|3A|3B|3D|40)/g, escaped => $as31[escaped]);
}
function decodeText(text) {
  try {
    return decodeURIComponent(text);
  } catch ($as32) {
    return text;
  }
}
function htmlTree(body) {
  if (body.length > 4 << 20) {
    throw new Error("\u7AD9\u6E90\u9875\u9762\u8FC7\u5927");
  }
  let $as33 = host.parseHtml(body);
  let $as34 = [$as33];
  while ($as34.length > 0) {
    let $as35 = $as34.pop();
    for (let $as36 of $as35.children || []) {
      $as36.parent = $as35;
      $as34.push($as36);
    }
  }
  return $as33;
}
function htmlNodes(root, match) {
  let $as37 = [];
  if (!root) {
    return $as37;
  }
  let $as38 = [root];
  while ($as38.length > 0) {
    let $as39 = $as38.pop();
    if (match($as39)) {
      $as37.push($as39);
    }
    let $as40 = $as39.children || [];
    for (let $as41 = $as40.length - 1; $as41 >= 0; $as41--) {
      $as38.push($as40[$as41]);
    }
  }
  return $as37;
}
function htmlAttr(node, name) {
  return node && node.attrs && typeof node.attrs[name] === "string" ? node.attrs[name] : "";
}
function htmlClass(node, name) {
  return htmlAttr(node, "class").split(/\s+/).includes(name);
}
function htmlFirstClass(root, name) {
  return htmlNodes(root, node => htmlClass(node, name))[0] || null;
}
function htmlText(root) {
  let $as42 = [];
  for (let $as43 of htmlNodes(root, node2 => node2.tag === void 0 && typeof node2.text === "string")) {
    if ($as43.parent && ($as43.parent.tag === "script" || $as43.parent.tag === "style")) {
      continue;
    }
    $as42.push($as43.text);
  }
  return $as42.join(" ").split(/\s+/).filter(part => part !== "").join(" ");
}
function tagged(...names) {
  return node => names.includes(node.tag);
}
function validCategory(category) {
  if (category === "") {
    return true;
  }
  return category.length <= 96 && !/[/\\?#\x00\r\n]/.test(category);
}
function coverAddress(raw, base) {
  raw = String(raw || "").trim();
  if (raw === "" || raw.startsWith("data:")) {
    return "";
  }
  let $as44 = parseAddress(resolveUrl(base || $as0 + "/", raw));
  if (!$as44 || $as44.scheme !== "https" && $as44.scheme !== "http" || $as44.hostname === "" || $as44.userInfo) {
    return "";
  }
  return $as44.href;
}
function contentSegments(href) {
  let $as45 = parseAddress(String(href || "").trim());
  if (!$as45) {
    return [];
  }
  let $as46 = String($as45.path || "").split("/").filter(segment => segment !== "");
  if ($as46.length > 0 && /^dm[0-9]+$/.test($as46[0])) {
    $as46.shift();
  }
  if ($as46.length > 0 && $as8.includes($as46[0].toLowerCase())) {
    $as46.shift();
  }
  return $as46;
}
function cardSlug(href) {
  let $as47 = contentSegments(href);
  if ($as47.length !== 1) {
    return "";
  }
  let $as48 = $as47[0].trim();
  if (!$as4.test($as48) || $as9.includes($as48.toLowerCase())) {
    return "";
  }
  return $as48;
}
function decodeComponent(text) {
  try {
    return decodeURIComponent(text);
  } catch ($as49) {
    return text;
  }
}
function genreSlug(href) {
  let $as50 = contentSegments(href);
  if ($as50.length !== 2 || $as50[0].toLowerCase() !== "genres") {
    return "";
  }
  return decodeText($as50[1]).trim();
}
function metadataOf(document) {
  let $as51 = {};
  for (let $as52 of htmlNodes(document, tagged("meta"))) {
    let $as53 = firstNonEmpty(htmlAttr($as52, "property"), htmlAttr($as52, "name"));
    let $as54 = htmlAttr($as52, "content").trim();
    if ($as53 !== "" && $as54 !== "" && !$as51[$as53]) {
      $as51[$as53] = $as54;
    }
  }
  return $as51;
}
function heading(document) {
  for (let $as55 of htmlNodes(document, tagged("h1"))) {
    let $as56 = htmlText($as55);
    if ($as56 !== "") {
      return $as56;
    }
  }
  return "";
}
function poster(document) {
  for (let $as57 of htmlNodes(document, tagged("video"))) {
    let $as58 = htmlAttr($as57, "data-poster");
    if ($as58 !== "") {
      return $as58;
    }
  }
  return "";
}
function cardImage(card) {
  let $as59 = null;
  for (let $as60 of htmlNodes(card, tagged("img"))) {
    let $as61 = htmlAttr($as60, "data-src");
    if ($as61 !== "" && !$as61.startsWith("data:")) {
      return $as60;
    }
    if ($as59 === null) {
      let $as62 = htmlAttr($as60, "src");
      if ($as62 !== "" && !$as62.startsWith("data:")) {
        $as59 = $as60;
      }
    }
  }
  return $as59;
}
function parseCards(document, base) {
  let $as63 = htmlNodes(document, node => node.tag === "div" && htmlClass(node, "thumbnail") && htmlClass(node, "group"));
  let $as64 = [];
  let $as65 = /* @__PURE__ */new Set();
  for (let $as66 of $as63) {
    if ($as64.length >= 500) {
      break;
    }
    let $as67 = "";
    for (let $as72 of htmlNodes($as66, tagged("a"))) {
      $as67 = cardSlug(htmlAttr($as72, "href"));
      if ($as67 !== "") {
        break;
      }
    }
    if ($as67 === "" || $as65.has($as67)) {
      continue;
    }
    let $as68 = cardImage($as66);
    let $as69 = htmlText(htmlFirstClass($as66, "my-2"));
    if ($as69 === "" && $as68 !== null) {
      $as69 = htmlAttr($as68, "alt").trim();
    }
    if ($as69 === "") {
      $as69 = $as67.toUpperCase();
    }
    if ($as68 === null && $as69 === $as67.toUpperCase()) {
      continue;
    }
    let $as70 = $as68 === null ? "" : coverAddress(firstNonEmpty(htmlAttr($as68, "data-src"), htmlAttr($as68, "src")), base);
    let $as71 = htmlNodes($as66, node => node.tag === "span" && htmlClass(node, "absolute") && (htmlClass(node, "bottom-1") || htmlClass(node, "left-1")))[0];
    $as65.add($as67);
    $as64.push({
      id: host.dramaId($as67),
      source: host.source,
      sourceId: $as67,
      title: truncate($as69, 512),
      name: truncate($as69, 512),
      cover: $as70,
      coverUrl: $as70,
      channelName: $as3,
      categoryName: "\u89C6\u9891",
      remark: truncate($as71 ? htmlText($as71) : "", 32)
    });
  }
  return $as64;
}
function hasMorePages(document, page) {
  let $as73 = 0;
  for (let $as74 of htmlNodes(document, tagged("a"))) {
    let $as75 = htmlAttr($as74, "href").match($as5);
    if ($as75) {
      $as73 = Math.max($as73, parseInt($as75[1], 10));
    }
    if (htmlAttr($as74, "rel") === "next") {
      return true;
    }
  }
  return $as73 > page;
}
function tagsOf(document) {
  let $as76 = [];
  for (let $as77 of htmlNodes(document, tagged("a"))) {
    if (genreSlug(htmlAttr($as77, "href")) === "") {
      continue;
    }
    let $as78 = htmlText($as77);
    if ($as78 === "" || $as76.includes($as78) || Array.from($as78).length > 48) {
      continue;
    }
    $as76.push($as78);
    if ($as76.length >= 16) {
      break;
    }
  }
  return $as76;
}
function digit(value) {
  if (value > 35) {
    return String.fromCharCode(value + 29);
  }
  if (value < 10) {
    return String.fromCharCode(48 + value);
  }
  return String.fromCharCode(97 + value - 10);
}
function symbol(index, radix) {
  return index < radix ? digit(index) : symbol(Math.floor(index / radix), radix) + digit(index % radix);
}
function unpack(match) {
  let $as79 = parseInt(match[2], 10);
  let $as80 = parseInt(match[3], 10);
  if (!($as79 >= 2 && $as79 <= 64) || !($as80 >= 1 && $as80 <= 2048)) {
    return "";
  }
  let $as81 = match[1].replace(/\\'/g, "'").replace(/\\\\/g, "\\");
  let $as82 = match[4].split("|");
  for (let $as83 = $as80 - 1; $as83 >= 0; $as83--) {
    if ($as83 >= $as82.length || $as82[$as83] === "") {
      continue;
    }
    let $as84 = new RegExp("\\b" + symbol($as83, $as79) + "\\b", "g");
    $as81 = $as81.replace($as84, () => $as82[$as83]);
  }
  return $as81;
}
function mediaScore(address) {
  let $as85 = /surrit\.com/i.test(address) ? 1e5 : 0;
  if (/\/playlist\.m3u8(?:[?#]|$)/i.test(address)) {
    $as85 += 1e4;
  }
  let $as86 = address.match(/\/(\d{3,4})p\//);
  return $as85 + ($as86 ? parseInt($as86[1], 10) : 1);
}
function mediaCandidates(body) {
  body = String(body || "");
  let $as87 = [];
  let $as88 = raw => {
    let $as89 = String(raw || "").replace(/\\\//g, "/").trim();
    if ($as89 !== "" && $as87.indexOf($as89) < 0) {
      $as87.push($as89);
    }
  };
  for (let $as90 of body.match($as6) || []) {
    $as88($as90);
  }
  for (let $as91 of body.matchAll($as7)) {
    for (let $as92 of unpack($as91).match($as6) || []) {
      $as88($as92);
    }
  }
  if ($as87.length === 0) {
    let $as93 = body.match(/surrit\.com\\?\/([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})/i);
    if ($as93) {
      $as88("https://surrit.com/" + $as93[1] + "/playlist.m3u8");
    }
  }
  return $as87.sort((left, right) => mediaScore(right) - mediaScore(left));
}
function rememberSite(base) {
  try {
    if (host.loadState("site") !== base) {
      host.saveState("site", base);
    }
  } catch ($as94) {}
}
function siteBases() {
  let $as95 = "";
  try {
    $as95 = String(host.loadState("site") || "").trim();
  } catch ($as97) {
    $as95 = "";
  }
  let $as96 = [];
  if ($as1.includes($as95)) {
    $as96.push($as95);
  }
  for (let $as98 of $as1) {
    if (!$as96.includes($as98)) {
      $as96.push($as98);
    }
  }
  return $as96;
}
function challengePage(body) {
  let $as99 = String(body || "").slice(0, 4096).toLowerCase();
  return $as99.includes("just a moment") || $as99.includes("cf-chl") || $as99.includes("challenge-platform") || $as99.includes("attention required") || $as99.includes("\u8BF7\u7A0D\u5019") || $as99.includes("\u6AA2\u67E5\u60A8\u7684\u700F\u89BD\u5668");
}
function fetchPage(paths, accept) {
  let $as100 = siteBases();
  let $as101 = null;
  for (let $as102 of $as100) {
    for (let $as103 of paths) {
      let $as104;
      try {
        $as104 = host.fetchText({
          url: $as102 + $as103,
          referer: $as102 + "/",
          userAgent: $as2
        });
      } catch ($as106) {
        $as101 = $as106;
        let $as107 = Number($as106 && $as106.status) || 0;
        if ($as107 >= 400 && $as107 < 500 && $as107 !== 429) {
          continue;
        }
        break;
      }
      let $as105 = String($as104 && $as104.body || "");
      if ($as105.trim() === "" || challengePage($as105) || accept && !accept($as105)) {
        $as101 = new Error("MissAV \u9875\u9762\u5185\u5BB9\u5F02\u5E38\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u6216\u66F4\u6362\u7F51\u7EDC");
        continue;
      }
      rememberSite($as102);
      return {
        base: $as102,
        url: $as102 + $as103,
        body: $as105
      };
    }
  }
  throw $as101 || new Error("MissAV \u65E0\u6CD5\u8FDE\u63A5");
}
function fetchCatalogPage(page, category, query) {
  if (page < 1 || page > 1e6 || query.length > 256 || !validCategory(category)) {
    throw new Error("MissAV \u76EE\u5F55\u67E5\u8BE2\u53C2\u6570\u65E0\u6548");
  }
  let $as108 = "?page=" + page;
  let $as109;
  if (query !== "") {
    let $as112 = pathEscape(query);
    $as109 = ["/cn/search/" + $as112 + $as108, "/search/" + $as112 + $as108];
  } else if (category !== "") {
    let $as113 = pathEscape(category);
    $as109 = ["/cn/genres/" + $as113 + $as108, "/genres/" + $as113 + $as108];
  } else {
    $as109 = ["/cn/new" + $as108, "/new" + $as108, "/" + $as108];
  }
  let $as110 = null;
  let $as111 = false;
  for (let $as114 of $as109) {
    let $as115;
    try {
      $as115 = fetchPage([$as114], body => body.includes("thumbnail"));
    } catch ($as118) {
      $as110 = $as118;
      continue;
    }
    let $as116 = htmlTree($as115.body);
    let $as117 = parseCards($as116, $as115.base);
    if ($as117.length > 0) {
      return {
        items: $as117,
        hasMore: hasMorePages($as116, page)
      };
    }
    $as111 = true;
  }
  if ($as111) {
    if (page === 1 && query === "" && category === "") {
      throw new Error("MissAV \u672A\u8FD4\u56DE\u5E94\u6709\u7684\u76EE\u5F55\u9875\uFF0C\u8BF7\u91CD\u8BD5");
    }
    return {
      items: [],
      hasMore: false
    };
  }
  throw $as110 || new Error("MissAV \u65E0\u6CD5\u8FDE\u63A5");
}
module.exports = {
  validCategory,
  categories() {
    let $as119 = fetchPage(["/cn/genres", "/genres"], body => body.includes("genres"));
    let $as120 = htmlTree($as119.body);
    let $as121 = [];
    let $as122 = {};
    for (let $as123 of htmlNodes($as120, tagged("a"))) {
      let $as124 = genreSlug(htmlAttr($as123, "href"));
      if ($as124 === "" || !validCategory($as124)) {
        continue;
      }
      let $as125 = htmlText($as123);
      if ($as125 === "") {
        continue;
      }
      if (!Reflect.apply(Object.prototype.hasOwnProperty, $as122, [$as124])) {
        $as122[$as124] = $as125;
        $as121.push($as124);
      } else if (Array.from($as125).length < Array.from($as122[$as124]).length) {
        $as122[$as124] = $as125;
      }
    }
    return $as121.slice(0, 200).map(slug => ({
      id: slug,
      name: truncate($as122[slug], 48)
    }));
  },
  catalogPage(page, category) {
    return fetchCatalogPage(page, category, "");
  },
  search(page, query) {
    query = query.trim();
    if (query === "" || query.length > 256) {
      throw new Error("MissAV \u641C\u7D22\u5173\u952E\u8BCD\u65E0\u6548");
    }
    return fetchCatalogPage(page, "", query);
  },
  detail(sourceId) {
    if (!$as4.test(sourceId)) {
      throw new Error("MissAV \u89C6\u9891 ID \u65E0\u6548");
    }
    let $as126 = fetchPage(["/cn/" + sourceId, "/" + sourceId], body => body.includes("og:title") || body.includes("og:image"));
    let $as127 = htmlTree($as126.body);
    let $as128 = metadataOf($as127);
    let $as129 = firstNonEmpty(heading($as127), $as128["og:title"], $as128["twitter:title"]);
    if ($as129 === "") {
      throw new Error("MissAV \u8BE6\u60C5\u7F3A\u5C11\u89C6\u9891\u6807\u9898");
    }
    let $as130 = $as129.match(/^([A-Za-z]{2,10}-\d{2,6})\s+([\s\S]+)$/);
    let $as131 = $as130 ? $as130[1].toUpperCase() : $as129;
    let $as132 = $as130 ? $as130[2].replace(/\s+/g, " ").trim() : "";
    let $as133 = firstNonEmpty($as128["og:description"], $as128["description"]);
    let $as134 = $as132 && $as133 && $as133 !== $as132 ? $as132 + "\n\n" + $as133 : $as132 || $as133;
    let $as135 = coverAddress(firstNonEmpty($as128["og:image"], $as128["twitter:image"], poster($as127)), $as126.base);
    let $as136 = {
      id: host.dramaId(sourceId),
      source: host.source,
      sourceId,
      title: truncate($as131, 512),
      name: truncate($as131, 512),
      desc: truncate($as134, 12e3),
      intro: truncate($as134, 12e3),
      cover: $as135,
      coverUrl: $as135,
      channelName: $as3,
      categoryName: "\u89C6\u9891",
      onlineDate: releaseDate($as128["og:video:release_date"]),
      tags: tagsOf($as127),
      totalEpisode: 1,
      episodeCount: 1
    };
    let $as137 = {
      id: host.chapterId(sourceId, sourceId),
      source: host.source,
      title: "\u6B63\u7247",
      currentEpisode: 1,
      videoUrl: "missav-play://" + sourceId,
      pageUrl: $as126.url,
      referer: $as126.url
    };
    return {
      drama: $as136,
      chapters: [$as137]
    };
  },
  resolveMedia(task) {
    let $as138 = host.source + ":";
    let $as139 = String(task.dramaId || "").startsWith($as138) ? task.dramaId.slice($as138.length).trim() : "";
    if (!$as4.test($as139) || !String(task.chapter && task.chapter.id || "").startsWith(host.chapterId($as139, ""))) {
      throw new Error("MissAV \u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as140 = fetchPage(["/cn/" + $as139, "/" + $as139], body => body.includes("surrit") || body.includes(".m3u8"));
    let $as141 = mediaCandidates($as140.body);
    if ($as141.length === 0) {
      throw new Error("MissAV \u9875\u9762\u91CC\u672A\u89E3\u6790\u5230\u64AD\u653E\u5730\u5740");
    }
    let $as142 = null;
    for (let $as143 of $as141) {
      try {
        return host.prepareWebMedia({
          url: $as143,
          referer: $as140.url
        }, $as3);
      } catch ($as144) {
        $as142 = $as144;
      }
    }
    throw $as142 || new Error("MissAV \u64AD\u653E\u5730\u5740\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u8BD5");
  }
};
