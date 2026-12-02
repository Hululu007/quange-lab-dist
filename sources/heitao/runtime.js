let $as0 = "https://heitaodj.com";
let $as1 = "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";
let $as2 = "heitao_age_confirmed=1";
let $as3 = "\u9ED1\u6843";
let $as4 = /^[1-9][0-9]{0,17}$/;
let $as5 = /\/index\.php\/vod\/play\/id\/(\d+)\/sid\/(\d+)\/nid\/(\d+)\.html/i;
let $as6 = /\/index\.php\/vod\/player\/id\/\d+\/nid\/(\d+)\/sid\/(\d+)\.html/i;
let $as7 = /^(\d+)集$/;
let $as8 = /\/vod\/search\/page\/(\d+)\/wd\//i;
function truncate(text, limit) {
  let $as9 = text.trim();
  let $as10 = Array.from($as9);
  return $as10.length <= limit ? $as9 : $as10.slice(0, limit).join("") + "...";
}
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function parseAddress(raw) {
  try {
    return host.parseUrl(raw);
  } catch ($as11) {
    return null;
  }
}
function parseInteger(text) {
  return /^[+-]?\d+$/.test(text) ? parseInt(text, 10) : NaN;
}
function htmlUnescape(text) {
  let $as12 = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: "\xA0"
  };
  return text.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (entity, body) => {
    if (body[0] === "#") {
      let $as13 = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return $as13 > 0 && $as13 <= 1114111 ? String.fromCodePoint($as13) : entity;
    }
    return Reflect.apply(Object.prototype.hasOwnProperty, $as12, [body]) ? $as12[body] : entity;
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
  let $as14 = parseAddress(ref);
  if (!$as14) {
    return ref;
  }
  let $as15 = $as14.href;
  if ($as14.scheme === "") {
    try {
      $as15 = host.resolveUrl(base, ref);
    } catch ($as16) {
      return ref;
    }
  }
  return $as15.replace(/^http:/, "https:");
}
function httpAddress(raw) {
  let $as17 = parseAddress(String(raw).trim());
  return $as17 !== null && ($as17.scheme === "http" || $as17.scheme === "https") && $as17.hostname !== "" && !$as17.userInfo;
}
function coverAddress(value, pageUrl) {
  if (Array.isArray(value)) {
    for (let $as18 of value) {
      let $as19 = coverAddress($as18, pageUrl);
      if ($as19 !== "") {
        return $as19;
      }
    }
  } else if (isRecord(value)) {
    for (let $as20 of ["url", "contentUrl", "thumbnailUrl"]) {
      let $as21 = coverAddress(value[$as20], pageUrl);
      if ($as21 !== "") {
        return $as21;
      }
    }
  } else if (typeof value === "string" && value.trim() !== "") {
    let $as22;
    try {
      $as22 = host.resolveUrl(pageUrl, value.trim());
    } catch ($as23) {
      return "";
    }
    if (httpAddress($as22)) {
      return $as22;
    }
  }
  return "";
}
function pathEscape(text) {
  let $as24 = {
    "%24": "$",
    "%26": "&",
    "%2B": "+",
    "%2C": ",",
    "%3A": ":",
    "%3B": ";",
    "%3D": "=",
    "%40": "@"
  };
  return encodeURIComponent(text).replace(/[!'()*]/g, character => "%" + character.charCodeAt(0).toString(16).toUpperCase()).replace(/%(?:24|26|2B|2C|3A|3B|3D|40)/g, escaped => $as24[escaped]);
}
function percentDecode(text, plusIsSpace) {
  if (/%(?![0-9a-fA-F]{2})/.test(text)) {
    return null;
  }
  let $as25 = [];
  for (let $as26 = 0; $as26 < text.length; $as26++) {
    let $as27 = text[$as26];
    if ($as27 === "%") {
      $as25.push(parseInt(text.slice($as26 + 1, $as26 + 3), 16));
      $as26 += 2;
    } else if (plusIsSpace && $as27 === "+") {
      $as25.push(32);
    } else {
      for (let $as28 of host.utf8Encode($as27)) {
        $as25.push($as28);
      }
    }
  }
  return host.utf8Decode($as25);
}
function queryParameters(query) {
  let $as29 = {};
  for (let $as30 of query.split("&")) {
    if ($as30 === "" || $as30.includes(";")) {
      continue;
    }
    let $as31 = $as30.indexOf("=");
    let $as32 = percentDecode($as31 < 0 ? $as30 : $as30.slice(0, $as31), true);
    let $as33 = percentDecode($as31 < 0 ? "" : $as30.slice($as31 + 1), true);
    if ($as32 === null || $as33 === null) {
      continue;
    }
    ($as29[$as32] = $as29[$as32] || []).push($as33);
  }
  return $as29;
}
function origin(parsed) {
  let $as34 = parsed.scheme.toLowerCase();
  let $as35 = parsed.host.toLowerCase();
  if ($as34 === "https" && parsed.port === "443" || $as34 === "http" && parsed.port === "80") {
    $as35 = $as35.slice(0, $as35.length - parsed.port.length - 1);
  }
  return $as34 + "://" + $as35;
}
function routeParameters(pageUrl, reference) {
  let $as36 = parseAddress(pageUrl);
  if (!$as36 || reference === "") {
    return null;
  }
  let $as37;
  try {
    $as37 = host.resolveUrl(pageUrl, reference);
  } catch ($as43) {
    return null;
  }
  let $as38 = parseAddress($as37);
  if (!$as38 || $as38.userInfo || origin($as38) !== origin($as36)) {
    return null;
  }
  let $as39 = $as38.path.startsWith("/index.php") ? $as38.path.slice("/index.php".length) : $as38.path;
  if ($as39.endsWith(".html")) {
    $as39 = $as39.slice(0, -5);
  }
  let $as40 = $as39.replace(/^\/+|\/+$/g, "").split("/");
  if ($as40.length < 2 || $as40[0] !== "vod" || $as40.length % 2 !== 0) {
    return null;
  }
  if (!["type", "show", "search", "play", "detail"].includes($as40[1])) {
    return null;
  }
  let $as41 = {};
  for (let $as44 = 2; $as44 + 1 < $as40.length; $as44 += 2) {
    $as41[$as40[$as44]] = $as40[$as44 + 1];
  }
  let $as42 = queryParameters($as38.query);
  for (let $as45 of Object.keys($as42)) {
    if ($as42[$as45].length === 1 && !$as41[$as45]) {
      $as41[$as45] = $as42[$as45][0];
    }
  }
  return {
    action: $as40[1],
    values: $as41
  };
}
function htmlTree(body) {
  if (body.length > 4 << 20) {
    throw new Error("\u7AD9\u6E90\u9875\u9762\u8FC7\u5927");
  }
  let $as46 = host.parseHtml(body);
  let $as47 = [$as46];
  while ($as47.length > 0) {
    let $as48 = $as47.pop();
    for (let $as49 of $as48.children || []) {
      $as49.parent = $as48;
      $as47.push($as49);
    }
  }
  return $as46;
}
function htmlNodes(root, match) {
  let $as50 = [];
  if (!root) {
    return $as50;
  }
  let $as51 = [root];
  while ($as51.length > 0) {
    let $as52 = $as51.pop();
    if (match($as52)) {
      $as50.push($as52);
    }
    let $as53 = $as52.children || [];
    for (let $as54 = $as53.length - 1; $as54 >= 0; $as54--) {
      $as51.push($as53[$as54]);
    }
  }
  return $as50;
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
  let $as55 = [];
  for (let $as56 of htmlNodes(root, node2 => node2.tag === void 0 && typeof node2.text === "string")) {
    if ($as56.parent && ($as56.parent.tag === "script" || $as56.parent.tag === "style")) {
      continue;
    }
    $as55.push($as56.text);
  }
  return $as55.join(" ").split(/\s+/).filter(part => part !== "").join(" ");
}
function tagged(name) {
  return node => node.tag === name;
}
function fetchPage(address) {
  let $as57 = host.fetchText({
    url: address,
    referer: $as0 + "/",
    userAgent: $as1
  });
  return {
    document: htmlTree($as57.body),
    pageUrl: $as57.url
  };
}
function validCategory(category) {
  return category === "" || category.length <= 6 && $as4.test(category);
}
function scriptText(node) {
  return (node.children || []).filter(child => child.tag === void 0).map(child => child.text).join("").trim();
}
function seriesShaped(value) {
  return value === null || isRecord(value) && ["@type", "name", "description"].every(key => value[key] === void 0 || value[key] === null || typeof value[key] === "string");
}
function seriesMeta(value) {
  return value === null ? {} : value;
}
function isSeries(value) {
  return typeof value["@type"] === "string" && value["@type"].toLowerCase() === "tvseries";
}
function seriesMetadata(document) {
  for (let $as58 of htmlNodes(document, node => node.tag === "script" && htmlAttr(node, "type").toLowerCase().includes("ld+json"))) {
    let $as59 = scriptText($as58);
    if ($as59 === "") {
      continue;
    }
    let $as60;
    try {
      $as60 = JSON.parse($as59);
    } catch ($as61) {
      continue;
    }
    if (Array.isArray($as60)) {
      if ($as60.every(seriesShaped)) {
        let $as62 = $as60.map(seriesMeta).find(isSeries);
        if ($as62) {
          return $as62;
        }
      }
      continue;
    }
    if (seriesShaped($as60) && isSeries(seriesMeta($as60))) {
      return $as60;
    }
  }
  return {};
}
function categoryName(document) {
  for (let $as63 of htmlNodes(document, tagged("li"))) {
    let $as64 = htmlText($as63).trim();
    if ($as64.startsWith("\u5206\u7C7B\uFF1A")) {
      let $as65 = $as64.slice("\u5206\u7C7B\uFF1A".length).trim();
      if ($as65 !== "") {
        return $as65;
      }
    }
  }
  return "";
}
function tagsOf(document) {
  let $as66 = htmlFirstClass(document, "detail-tags");
  let $as67 = [];
  for (let $as68 of htmlNodes($as66, tagged("a"))) {
    let $as69 = htmlText($as68).trim();
    if ($as69 === "" || Array.from($as69).length > 48 || $as67.includes($as69)) {
      continue;
    }
    $as67.push($as69);
    if ($as67.length >= 32) {
      break;
    }
  }
  return $as67;
}
function episodeCount(remark) {
  let $as70 = remark.trim().match($as7);
  if (!$as70) {
    return 0;
  }
  let $as71 = parseInt($as70[1], 10);
  return $as71 >= 1 && $as71 <= 1e5 ? $as71 : 0;
}
function parseCards(document, pageUrl) {
  let $as72 = [];
  let $as73 = /* @__PURE__ */new Set();
  for (let $as74 of htmlNodes(document, node => node.tag === "a" && htmlClass(node, "thumb"))) {
    let $as75 = routeParameters(pageUrl, htmlAttr($as74, "href"));
    let $as76 = $as75 ? $as75.values.id || "" : "";
    if (!$as75 || $as75.action !== "detail" || !$as4.test($as76) || $as73.has($as76)) {
      continue;
    }
    let $as77 = htmlNodes($as74, tagged("img"));
    let $as78 = htmlAttr($as74, "title").trim();
    for (let $as84 of $as77) {
      if ($as78 === "") {
        $as78 = htmlAttr($as84, "alt").trim();
      }
      if ($as78 !== "") {
        break;
      }
    }
    if ($as78 === "") {
      $as78 = htmlText($as74).trim();
    }
    if ($as78 === "") {
      continue;
    }
    $as73.add($as76);
    let $as79 = "";
    for (let $as85 of $as77) {
      for (let $as86 of ["src", "data-src", "data-original"]) {
        $as79 = coverAddress(htmlAttr($as85, $as86), pageUrl);
        if ($as79 !== "") {
          break;
        }
      }
      if ($as79 !== "") {
        break;
      }
    }
    let $as80 = htmlFirstClass($as74, "label");
    let $as81 = $as80 ? truncate(htmlText($as80), 64) : "";
    let $as82 = {
      id: host.dramaId($as76),
      source: host.source,
      sourceId: $as76,
      title: truncate($as78, 512),
      name: truncate($as78, 512),
      cover: $as79,
      coverUrl: $as79,
      channelName: $as3,
      categoryName: "\u77ED\u5267",
      remark: $as81,
      badge: $as81
    };
    let $as83 = episodeCount($as81);
    if ($as83 > 0) {
      $as82.episodeCount = $as83;
      $as82.totalEpisode = $as83;
    }
    $as72.push($as82);
    if ($as72.length >= 500) {
      break;
    }
  }
  return $as72;
}
function pageCount(document, pageUrl, category, query, page) {
  let $as87 = page;
  for (let $as88 of htmlNodes(document, tagged("a"))) {
    let $as89 = htmlAttr($as88, "href");
    let $as90 = "";
    if (query !== "") {
      let $as92 = $as89.match($as8);
      if ($as92) {
        $as90 = $as92[1];
      }
    } else {
      let $as93 = routeParameters(pageUrl, $as89);
      if ($as93 && ($as93.action === "show" || $as93.action === "type") && ($as93.values.id || "") === category) {
        $as90 = $as93.values.page || "";
      }
    }
    let $as91 = parseInteger($as90);
    if ($as91 > $as87 && $as91 < 1e5) {
      $as87 = $as91;
    }
  }
  return $as87;
}
function catalogAddress(page, category, query) {
  if (query !== "") {
    let $as95 = pathEscape(query);
    return page <= 1 ? $as0 + "/index.php/vod/search/wd/" + $as95 + ".html" : $as0 + "/index.php/vod/search/page/" + page + "/wd/" + $as95 + ".html";
  }
  let $as94 = $as0 + "/index.php/vod/show";
  if (category !== "") {
    $as94 += "/id/" + category;
  }
  return page <= 1 ? $as94 + ".html" : $as94 + "/page/" + page + ".html";
}
function fetchCatalogPage(page, category, query) {
  query = query.trim();
  if (page < 1 || page > 1e5 || query.length > 256 || !validCategory(category)) {
    throw new Error("\u9ED1\u6843\u76EE\u5F55\u67E5\u8BE2\u53C2\u6570\u65E0\u6548");
  }
  let {
    document: $as96,
    pageUrl: $as97
  } = fetchPage(catalogAddress(page, category, query));
  let $as98 = parseCards($as96, $as97);
  return {
    items: $as98,
    hasMore: pageCount($as96, $as97, category, query, page) > page
  };
}
function chaptersOf(document, sourceId) {
  let $as99 = /* @__PURE__ */new Map();
  let $as100 = /* @__PURE__ */new Set();
  for (let $as104 of htmlNodes(document, tagged("a"))) {
    let $as105 = htmlAttr($as104, "href").match($as5);
    if (!$as105 || $as105[1] !== sourceId) {
      continue;
    }
    let $as106 = parseInt($as105[2], 10);
    let $as107 = parseInt($as105[3], 10);
    if (!($as106 >= 1) || !($as107 >= 1)) {
      continue;
    }
    let $as108 = $as106 + ":" + $as107;
    if ($as100.has($as108)) {
      continue;
    }
    $as100.add($as108);
    let $as109 = htmlText($as104).trim() || "\u7B2C " + $as107 + " \u96C6";
    if (!$as99.has($as106)) {
      $as99.set($as106, []);
    }
    $as99.get($as106).push({
      sid: $as106,
      nid: $as107,
      title: $as109
    });
  }
  let $as101 = [];
  let $as102 = 0;
  for (let [$as110, $as111] of $as99) {
    if ($as111.length > $as101.length || $as111.length === $as101.length && $as110 < $as102) {
      $as101 = $as111;
      $as102 = $as110;
    }
  }
  let $as103 = $as101.map(item => {
    let $as112 = item.sid + ":" + item.nid;
    return {
      id: host.chapterId(sourceId, $as112),
      source: host.source,
      title: truncate(item.title, 128),
      currentEpisode: item.nid,
      videoUrl: "heitao-player://" + $as112,
      pageUrl: $as0 + "/index.php/vod/player/id/" + sourceId + "/nid/" + item.nid + "/sid/" + item.sid + ".html",
      referer: $as0 + "/"
    };
  });
  return $as103.map((chapter, index) => ({
    chapter,
    index
  })).sort((left, right) => left.chapter.currentEpisode - right.chapter.currentEpisode || (left.chapter.id < right.chapter.id ? -1 : left.chapter.id > right.chapter.id ? 1 : left.index - right.index)).map(entry => entry.chapter);
}
function separateEpisode(key) {
  let $as113 = key.split(":");
  if ($as113.length !== 2) {
    return null;
  }
  let $as114 = parseInteger($as113[0]);
  let $as115 = parseInteger($as113[1]);
  return $as114 >= 1 && $as115 >= 1 ? {
    sid: $as114,
    nid: $as115
  } : null;
}
function playerId(raw) {
  let $as116 = String(raw || "").match($as6);
  if (!$as116) {
    return null;
  }
  let $as117 = parseInteger($as116[1]);
  let $as118 = parseInteger($as116[2]);
  return $as118 >= 1 && $as117 >= 1 ? {
    sid: $as118,
    nid: $as117
  } : null;
}
function readPlayerConfig(body) {
  let $as119 = body.indexOf("player_aaaa");
  if ($as119 < 0) {
    throw new Error("\u9ED1\u6843\u64AD\u653E\u5668\u672A\u8FD4\u56DE\u914D\u7F6E");
  }
  let $as120 = body.slice($as119);
  let $as121 = $as120.indexOf("{");
  if ($as121 < 0) {
    throw new Error("\u9ED1\u6843\u64AD\u653E\u5668\u914D\u7F6E\u65E0\u6548");
  }
  let $as122 = 0;
  let $as123 = false;
  let $as124 = false;
  let $as125 = -1;
  for (let $as127 = $as121; $as127 < $as120.length && $as125 < 0; $as127++) {
    let $as128 = $as120[$as127];
    if ($as123) {
      if ($as124) {
        $as124 = false;
      } else if ($as128 === "\\") {
        $as124 = true;
      } else if ($as128 === '"') {
        $as123 = false;
      }
      continue;
    }
    if ($as128 === '"') {
      $as123 = true;
    } else if ($as128 === "{") {
      $as122++;
    } else if ($as128 === "}") {
      $as122--;
      if ($as122 === 0) {
        $as125 = $as127;
      }
    }
  }
  if ($as125 < 0) {
    throw new Error("\u9ED1\u6843\u64AD\u653E\u5668\u914D\u7F6E\u4E0D\u5B8C\u6574");
  }
  let $as126;
  try {
    $as126 = JSON.parse($as120.slice($as121, $as125 + 1));
  } catch ($as129) {
    throw new Error("\u9ED1\u6843\u64AD\u653E\u5668\u914D\u7F6E\u89E3\u6790\u5931\u8D25\uFF1A" + $as129.message);
  }
  if (!isRecord($as126) || $as126.url !== void 0 && $as126.url !== null && typeof $as126.url !== "string") {
    throw new Error("\u9ED1\u6843\u64AD\u653E\u5668\u914D\u7F6E\u89E3\u6790\u5931\u8D25\uFF1A\u64AD\u653E\u5730\u5740\u683C\u5F0F\u65E0\u6548");
  }
  if (typeof $as126.url !== "string" || $as126.url.trim() === "") {
    throw new Error("\u9ED1\u6843\u8BE5\u96C6\u6682\u65E0\u53EF\u7528\u64AD\u653E\u5730\u5740");
  }
  return $as126;
}
function encryptMode(value) {
  if (typeof value === "number") {
    return Math.trunc(value);
  }
  if (typeof value === "string") {
    let $as130 = parseInteger(value.trim());
    return isNaN($as130) ? 0 : $as130;
  }
  return value === true ? 1 : 0;
}
function decryptMediaUrl(raw, encrypt) {
  raw = raw.trim();
  if (encrypt === 0) {
    return raw;
  }
  if (encrypt !== 1 && encrypt !== 2) {
    throw new Error("\u9ED1\u6843\u64AD\u653E\u5730\u5740\u52A0\u5BC6\u65B9\u5F0F\u6682\u4E0D\u652F\u6301");
  }
  let $as131 = raw;
  if (encrypt === 2) {
    try {
      $as131 = host.utf8Decode(host.base64Decode(raw));
    } catch ($as133) {
      throw new Error("\u9ED1\u6843\u64AD\u653E\u5730\u5740\u89E3\u7801\u5931\u8D25");
    }
  }
  let $as132 = percentDecode($as131, false);
  if ($as132 === null) {
    throw new Error("\u9ED1\u6843\u64AD\u653E\u5730\u5740\u89E3\u7801\u5931\u8D25");
  }
  return $as132;
}
module.exports = {
  validCategory,
  categories() {
    let {
      document: $as134,
      pageUrl: $as135
    } = fetchPage($as0 + "/");
    let $as136 = [];
    let $as137 = /* @__PURE__ */new Set();
    for (let $as138 of htmlNodes($as134, tagged("a"))) {
      let $as139 = routeParameters($as135, htmlAttr($as138, "href"));
      let $as140 = $as139 ? $as139.values.id || "" : "";
      let $as141 = htmlText($as138).trim();
      if (!$as139 || $as139.action !== "type" || !validCategory($as140) || $as140 === "" || $as137.has($as140) || $as141 === "" || Array.from($as141).length > 48) {
        continue;
      }
      $as137.add($as140);
      $as136.push({
        id: $as140,
        name: $as141
      });
      if ($as136.length >= 32) {
        break;
      }
    }
    if ($as136.length === 0) {
      throw new Error("\u9ED1\u6843\u672A\u8FD4\u56DE\u6709\u6548\u7684\u5185\u5BB9\u5206\u7C7B");
    }
    return $as136;
  },
  catalogPage(page, category) {
    return fetchCatalogPage(page, category, "");
  },
  search(page, query) {
    return fetchCatalogPage(page, "", query);
  },
  detail(sourceId) {
    if (!$as4.test(sourceId)) {
      throw new Error("\u9ED1\u6843\u89C6\u9891 ID \u65E0\u6548");
    }
    let {
      document: $as142,
      pageUrl: $as143
    } = fetchPage($as0 + "/index.php/vod/detail/id/" + sourceId + ".html");
    let $as144 = seriesMetadata($as142);
    let $as145 = typeof $as144.name === "string" ? $as144.name.trim() : "";
    if ($as145 === "") {
      let $as150 = htmlFirstClass($as142, "title");
      $as145 = $as150 ? htmlText($as150).trim() : "";
    }
    if ($as145 === "") {
      throw new Error("\u9ED1\u6843\u8BE6\u60C5\u7F3A\u5C11\u5267\u540D");
    }
    let $as146 = chaptersOf($as142, sourceId);
    if ($as146.length === 0) {
      throw new Error("\u9ED1\u6843\u8BE5\u5267\u6682\u65E0\u53EF\u64AD\u653E\u5206\u96C6");
    }
    let $as147 = coverAddress($as144.image, $as143);
    if ($as147 === "") {
      for (let $as151 of htmlNodes(htmlFirstClass($as142, "albumDetailImg"), tagged("img"))) {
        $as147 = coverAddress(htmlAttr($as151, "src"), $as143);
        if ($as147 !== "") {
          break;
        }
      }
    }
    let $as148 = truncate(typeof $as144.description === "string" ? $as144.description : "", 12e3);
    let $as149 = {
      id: host.dramaId(sourceId),
      source: host.source,
      sourceId,
      title: truncate($as145, 512),
      name: truncate($as145, 512),
      desc: $as148,
      intro: $as148,
      cover: $as147,
      coverUrl: $as147,
      channelName: $as3,
      categoryName: categoryName($as142) || "\u77ED\u5267",
      tags: tagsOf($as142),
      totalEpisode: $as146.length,
      episodeCount: $as146.length
    };
    return {
      drama: $as149,
      chapters: $as146
    };
  },
  resolveMedia(task) {
    let $as152 = host.source + ":";
    let $as153 = task.dramaId.startsWith($as152) ? task.dramaId.slice($as152.length).trim() : "";
    let $as154 = host.chapterId($as153, "");
    if (!$as4.test($as153) || !task.chapter.id.startsWith($as154)) {
      throw new Error("\u9ED1\u6843\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as155 = separateEpisode(task.chapter.id.slice($as154.length)) || playerId(task.chapter.pageUrl);
    if (!$as155) {
      throw new Error("\u9ED1\u6843\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as156 = $as0 + "/index.php/vod/player/id/" + $as153 + "/nid/" + $as155.nid + "/sid/" + $as155.sid + ".html";
    let $as157 = $as0 + "/index.php/vod/play/id/" + $as153 + "/sid/" + $as155.sid + "/nid/" + $as155.nid + ".html";
    let $as158 = host.fetchText({
      url: $as156,
      referer: $as157,
      userAgent: $as1,
      cookie: $as2
    }).body;
    let $as159 = readPlayerConfig($as158);
    let $as160 = resolveUrl($as156, decryptMediaUrl($as159.url, encryptMode($as159.encrypt)));
    if (!httpAddress($as160)) {
      throw new Error("\u9ED1\u6843\u64AD\u653E\u5730\u5740\u65E0\u6548");
    }
    return host.prepareWebMedia({
      url: $as160,
      referer: $as0 + "/"
    }, $as3);
  }
};
