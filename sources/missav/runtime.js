let $as0 = "https://missav.live";
let $as1 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36";
let $as2 = "MissAV";
let $as3 = /^[a-z0-9][a-z0-9._-]{0,127}$/;
let $as4 = /\/(?:dm[0-9]+\/)?cn\/([a-z0-9][a-z0-9._-]{0,127})\/?$/;
let $as5 = /\/(?:dm[0-9]+\/)?cn\/genres\/([^/?#]+)\/?$/;
let $as6 = /[?&]page=([0-9]{1,7})/;
let $as7 = /https?:\/\/(?:[a-z0-9-]+\.)*surrit\.com\/[0-9a-f-]{36}\/(?:playlist\.m3u8|[0-9]{3,4}p\/video\.m3u8)/;
let $as8 = new RegExp("eval\\(function\\(p,a,c,k,e,d\\)\\{.*?\\}\\('((?:[^'\\\\]|\\\\.)*)',([0-9]+),([0-9]+),'((?:[^'\\\\]|\\\\.)*)'\\.split\\('\\|'\\)", "gs");
function truncate(text, limit) {
  let $as9 = text.trim();
  let $as10 = Array.from($as9);
  return $as10.length <= limit ? $as9 : $as10.slice(0, limit).join("") + "...";
}
function firstNonEmpty(...values) {
  for (let $as11 of values) {
    if (typeof $as11 === "string" && $as11.trim() !== "") {
      return $as11.trim();
    }
  }
  return "";
}
function pad2(value) {
  return value < 10 ? "0" + value : String(value);
}
function normalizeDate(text) {
  let $as12 = String(text).trim().match(/\d{4}-\d{1,2}-\d{1,2}/g) || [];
  for (let $as13 of $as12) {
    let [$as14, $as15, $as16] = $as13.split("-").map(part => parseInt(part, 10));
    if ($as14 >= 2e3 && $as14 <= 2100 && $as15 >= 1 && $as15 <= 12 && $as16 >= 1 && $as16 <= 31) {
      return $as14 + "-" + pad2($as15) + "-" + pad2($as16);
    }
  }
  return "";
}
function validDate(date) {
  let [$as17, $as18, $as19] = date.split("-").map(part => parseInt(part, 10));
  let $as20 = new Date(Date.UTC($as17, $as18 - 1, $as19));
  return $as20.getUTCFullYear() === $as17 && $as20.getUTCMonth() === $as18 - 1 && $as20.getUTCDate() === $as19;
}
function releaseDate(value) {
  value = String(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/i.test(value)) {
    let $as22 = Date.parse(value.replace(/(\.\d{3})\d+/, "$1"));
    if (!isNaN($as22)) {
      let $as23 = new Date($as22 + 8 * 3600 * 1e3);
      value = $as23.getUTCFullYear() + "-" + pad2($as23.getUTCMonth() + 1) + "-" + pad2($as23.getUTCDate());
    }
  }
  let $as21 = normalizeDate(value);
  return $as21 !== "" && validDate($as21) ? $as21 : "";
}
function parseAddress(raw) {
  try {
    return host.parseUrl(raw);
  } catch ($as24) {
    return null;
  }
}
function htmlUnescape(text) {
  let $as25 = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: "\xA0"
  };
  return text.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (entity, body) => {
    if (body[0] === "#") {
      let $as26 = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return $as26 > 0 && $as26 <= 1114111 ? String.fromCodePoint($as26) : entity;
    }
    return Reflect.apply(Object.prototype.hasOwnProperty, $as25, [body]) ? $as25[body] : entity;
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
  let $as27 = parseAddress(ref);
  if (!$as27) {
    return ref;
  }
  let $as28 = $as27.href;
  if ($as27.scheme === "") {
    try {
      $as28 = host.resolveUrl(base, ref);
    } catch ($as29) {
      return ref;
    }
  }
  return $as28.replace(/^http:/, "https:");
}
function pathEscape(text) {
  let $as30 = {
    "%24": "$",
    "%26": "&",
    "%2B": "+",
    "%2C": ",",
    "%3A": ":",
    "%3B": ";",
    "%3D": "=",
    "%40": "@"
  };
  return encodeURIComponent(text).replace(/[!'()*]/g, character => "%" + character.charCodeAt(0).toString(16).toUpperCase()).replace(/%(?:24|26|2B|2C|3A|3B|3D|40)/g, escaped => $as30[escaped]);
}
function htmlTree(body) {
  if (body.length > 4 << 20) {
    throw new Error("\u7AD9\u6E90\u9875\u9762\u8FC7\u5927");
  }
  let $as31 = host.parseHtml(body);
  let $as32 = [$as31];
  while ($as32.length > 0) {
    let $as33 = $as32.pop();
    for (let $as34 of $as33.children || []) {
      $as34.parent = $as33;
      $as32.push($as34);
    }
  }
  return $as31;
}
function htmlNodes(root, match) {
  let $as35 = [];
  if (!root) {
    return $as35;
  }
  let $as36 = [root];
  while ($as36.length > 0) {
    let $as37 = $as36.pop();
    if (match($as37)) {
      $as35.push($as37);
    }
    let $as38 = $as37.children || [];
    for (let $as39 = $as38.length - 1; $as39 >= 0; $as39--) {
      $as36.push($as38[$as39]);
    }
  }
  return $as35;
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
  let $as40 = [];
  for (let $as41 of htmlNodes(root, node2 => node2.tag === void 0 && typeof node2.text === "string")) {
    if ($as41.parent && ($as41.parent.tag === "script" || $as41.parent.tag === "style")) {
      continue;
    }
    $as40.push($as41.text);
  }
  return $as40.join(" ").split(/\s+/).filter(part => part !== "").join(" ");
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
function coverAddress(raw) {
  raw = String(raw || "").trim();
  if (raw === "" || raw.startsWith("data:")) {
    return "";
  }
  let $as42 = parseAddress(resolveUrl($as0 + "/", raw));
  if (!$as42 || $as42.scheme !== "https" && $as42.scheme !== "http" || $as42.hostname === "" || $as42.userInfo) {
    return "";
  }
  return $as42.href;
}
function pathMatch(href, pattern) {
  let $as43 = parseAddress(String(href || "").trim());
  if (!$as43) {
    return "";
  }
  let $as44 = $as43.path.match(pattern);
  return $as44 ? $as44[1] : "";
}
function cardSlug(href) {
  return pathMatch(href, $as4);
}
function decodeComponent(text) {
  try {
    return decodeURIComponent(text);
  } catch ($as45) {
    return text;
  }
}
function genreSlug(href) {
  return decodeComponent(pathMatch(href, $as5).trim());
}
function metadataOf(document) {
  let $as46 = {};
  for (let $as47 of htmlNodes(document, tagged("meta"))) {
    let $as48 = firstNonEmpty(htmlAttr($as47, "property"), htmlAttr($as47, "name"));
    let $as49 = htmlAttr($as47, "content").trim();
    if ($as48 !== "" && $as49 !== "" && !$as46[$as48]) {
      $as46[$as48] = $as49;
    }
  }
  return $as46;
}
function heading(document) {
  for (let $as50 of htmlNodes(document, tagged("h1"))) {
    let $as51 = htmlText($as50);
    if ($as51 !== "") {
      return $as51;
    }
  }
  return "";
}
function poster(document) {
  for (let $as52 of htmlNodes(document, tagged("video"))) {
    let $as53 = htmlAttr($as52, "data-poster");
    if ($as53 !== "") {
      return $as53;
    }
  }
  return "";
}
function cardImage(card) {
  let $as54 = null;
  for (let $as55 of htmlNodes(card, tagged("img"))) {
    let $as56 = htmlAttr($as55, "data-src");
    if ($as56 !== "" && !$as56.startsWith("data:")) {
      return $as55;
    }
    if ($as54 === null) {
      let $as57 = htmlAttr($as55, "src");
      if ($as57 !== "" && !$as57.startsWith("data:")) {
        $as54 = $as55;
      }
    }
  }
  return $as54;
}
function parseCards(document) {
  let $as58 = htmlNodes(document, node => node.tag === "div" && htmlClass(node, "thumbnail") && htmlClass(node, "group"));
  let $as59 = [];
  let $as60 = /* @__PURE__ */new Set();
  for (let $as61 of $as58) {
    if ($as59.length >= 500) {
      break;
    }
    let $as62 = "";
    for (let $as67 of htmlNodes($as61, tagged("a"))) {
      $as62 = cardSlug(htmlAttr($as67, "href"));
      if ($as62 !== "") {
        break;
      }
    }
    if ($as62 === "" || $as60.has($as62)) {
      continue;
    }
    let $as63 = cardImage($as61);
    let $as64 = htmlText(htmlFirstClass($as61, "my-2"));
    if ($as64 === "" && $as63 !== null) {
      $as64 = htmlAttr($as63, "alt").trim();
    }
    if ($as64 === "") {
      $as64 = $as62.toUpperCase();
    }
    let $as65 = $as63 === null ? "" : coverAddress(firstNonEmpty(htmlAttr($as63, "data-src"), htmlAttr($as63, "src")));
    let $as66 = htmlNodes($as61, node => node.tag === "span" && htmlClass(node, "absolute"))[0];
    $as60.add($as62);
    $as59.push({
      id: host.dramaId($as62),
      source: host.source,
      sourceId: $as62,
      title: truncate($as64, 512),
      name: truncate($as64, 512),
      cover: $as65,
      coverUrl: $as65,
      channelName: $as2,
      categoryName: "\u89C6\u9891",
      remark: truncate($as66 ? htmlText($as66) : "", 32)
    });
  }
  return $as59;
}
function hasMorePages(document, page) {
  let $as68 = 0;
  for (let $as69 of htmlNodes(document, tagged("a"))) {
    let $as70 = htmlAttr($as69, "href").match($as6);
    if ($as70) {
      $as68 = Math.max($as68, parseInt($as70[1], 10));
    }
  }
  return $as68 > page;
}
function tagsOf(document) {
  let $as71 = [];
  for (let $as72 of htmlNodes(document, tagged("a"))) {
    if (genreSlug(htmlAttr($as72, "href")) === "") {
      continue;
    }
    let $as73 = htmlText($as72);
    if ($as73 === "" || $as71.includes($as73) || Array.from($as73).length > 48) {
      continue;
    }
    $as71.push($as73);
    if ($as71.length >= 16) {
      break;
    }
  }
  return $as71;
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
  let $as74 = parseInt(match[2], 10);
  let $as75 = parseInt(match[3], 10);
  if (!($as74 >= 2 && $as74 <= 64) || !($as75 >= 1 && $as75 <= 1024)) {
    return "";
  }
  let $as76 = match[1].replace(/\\'/g, "'").replace(/\\\\/g, "\\");
  let $as77 = match[4].split("|");
  for (let $as78 = $as75 - 1; $as78 >= 0; $as78--) {
    if ($as78 >= $as77.length || $as77[$as78] === "") {
      continue;
    }
    let $as79 = new RegExp("\\b" + symbol($as78, $as74) + "\\b", "g");
    $as76 = $as76.replace($as79, () => $as77[$as78]);
  }
  return $as76;
}
function mediaAddress(body) {
  for (let $as81 of body.matchAll($as8)) {
    let $as82 = unpack($as81).match($as7);
    if ($as82) {
      return $as82[0];
    }
  }
  let $as80 = body.match($as7);
  return $as80 ? $as80[0] : "";
}
function fetchDocument(address) {
  return htmlTree(host.fetchText({
    url: address,
    referer: $as0 + "/",
    userAgent: $as1
  }).body);
}
function fetchCatalogPage(page, category, query) {
  if (page < 1 || page > 1e6 || query.length > 256 || !validCategory(category)) {
    throw new Error("MissAV \u76EE\u5F55\u67E5\u8BE2\u53C2\u6570\u65E0\u6548");
  }
  let $as83 = $as0 + "/cn/new";
  if (query !== "") {
    $as83 = $as0 + "/cn/search/" + pathEscape(query);
  } else if (category !== "") {
    $as83 = $as0 + "/cn/genres/" + pathEscape(category);
  }
  let $as84 = fetchDocument($as83 + "?page=" + page);
  let $as85 = parseCards($as84);
  let $as86 = hasMorePages($as84, page);
  if ($as85.length === 0 && ($as86 || page === 1 && query === "" && category === "")) {
    throw new Error("MissAV \u672A\u8FD4\u56DE\u5E94\u6709\u7684\u76EE\u5F55\u9875\uFF0C\u8BF7\u91CD\u8BD5");
  }
  return {
    items: $as85,
    hasMore: $as86
  };
}
module.exports = {
  validCategory,
  categories() {
    let $as87 = fetchDocument($as0 + "/cn/genres");
    let $as88 = [];
    let $as89 = {};
    for (let $as90 of htmlNodes($as87, tagged("a"))) {
      let $as91 = genreSlug(htmlAttr($as90, "href"));
      if ($as91 === "" || !validCategory($as91)) {
        continue;
      }
      let $as92 = htmlText($as90);
      if ($as92 === "") {
        continue;
      }
      if (!Reflect.apply(Object.prototype.hasOwnProperty, $as89, [$as91])) {
        $as89[$as91] = $as92;
        $as88.push($as91);
      } else if (Array.from($as92).length < Array.from($as89[$as91]).length) {
        $as89[$as91] = $as92;
      }
    }
    return $as88.slice(0, 200).map(slug => ({
      id: slug,
      name: truncate($as89[slug], 48)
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
    if (!$as3.test(sourceId)) {
      throw new Error("MissAV \u89C6\u9891 ID \u65E0\u6548");
    }
    let $as93 = $as0 + "/cn/" + sourceId;
    let $as94 = fetchDocument($as93);
    let $as95 = metadataOf($as94);
    let $as96 = firstNonEmpty(heading($as94), $as95["og:title"], $as95["twitter:title"]);
    if ($as96 === "") {
      throw new Error("MissAV \u8BE6\u60C5\u7F3A\u5C11\u89C6\u9891\u6807\u9898");
    }
    let $as97 = $as96.match(/^([A-Za-z]{2,10}-\d{2,6})\s+([\s\S]+)$/);
    let $as98 = $as97 ? $as97[1].toUpperCase() : $as96;
    let $as99 = $as97 ? $as97[2].replace(/\s+/g, " ").trim() : "";
    let $as100 = firstNonEmpty($as95["og:description"], $as95["description"]);
    let $as101 = $as99 && $as100 && $as100 !== $as99 ? $as99 + "\n\n" + $as100 : $as99 || $as100;
    let $as102 = coverAddress(firstNonEmpty($as95["og:image"], $as95["twitter:image"], poster($as94)));
    let $as103 = {
      id: host.dramaId(sourceId),
      source: host.source,
      sourceId,
      title: truncate($as98, 512),
      name: truncate($as98, 512),
      desc: truncate($as101, 12e3),
      intro: truncate($as101, 12e3),
      cover: $as102,
      coverUrl: $as102,
      channelName: $as2,
      categoryName: "\u89C6\u9891",
      onlineDate: releaseDate($as95["og:video:release_date"]),
      tags: tagsOf($as94),
      totalEpisode: 1,
      episodeCount: 1
    };
    let $as104 = {
      id: host.chapterId(sourceId, sourceId),
      source: host.source,
      title: "\u6B63\u7247",
      currentEpisode: 1,
      videoUrl: "missav-play://" + sourceId,
      pageUrl: $as93,
      referer: $as93
    };
    return {
      drama: $as103,
      chapters: [$as104]
    };
  },
  resolveMedia(task) {
    let $as105 = host.source + ":";
    let $as106 = task.dramaId.startsWith($as105) ? task.dramaId.slice($as105.length).trim() : "";
    if (!$as3.test($as106) || !task.chapter.id.startsWith(host.chapterId($as106, ""))) {
      throw new Error("MissAV \u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as107 = $as0 + "/cn/" + $as106;
    let $as108 = host.fetchText({
      url: $as107,
      referer: $as0 + "/",
      userAgent: $as1
    }).body;
    let $as109 = mediaAddress($as108);
    if ($as109 === "") {
      throw new Error("MissAV \u9875\u9762\u91CC\u672A\u89E3\u6790\u5230\u64AD\u653E\u5730\u5740");
    }
    return host.prepareWebMedia({
      url: $as109,
      referer: $as107
    }, $as2);
  }
};
