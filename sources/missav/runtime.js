let $as0 = "https://missav.live";
let $as1 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36";
let $as2 = "MissAV";
let $as3 = /^[a-z0-9][a-z0-9._-]{0,127}$/;
let $as4 = /\/(?:dm[0-9]+\/)?cn\/([a-z0-9][a-z0-9._-]{0,127})\/?$/;
let $as5 = /\/(?:dm[0-9]+\/)?cn\/genres\/([^/?#]+)\/?$/;
let $as6 = /[?&]page=([0-9]{1,7})/;
let $as7 = /https?:\/\/surrit\.com\/[0-9a-f-]{36}\/playlist\.m3u8/;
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
function genreSlug(href) {
  return pathMatch(href, $as5).trim();
}
function metadataOf(document) {
  let $as45 = {};
  for (let $as46 of htmlNodes(document, tagged("meta"))) {
    let $as47 = firstNonEmpty(htmlAttr($as46, "property"), htmlAttr($as46, "name"));
    let $as48 = htmlAttr($as46, "content").trim();
    if ($as47 !== "" && $as48 !== "" && !$as45[$as47]) {
      $as45[$as47] = $as48;
    }
  }
  return $as45;
}
function heading(document) {
  for (let $as49 of htmlNodes(document, tagged("h1"))) {
    let $as50 = htmlText($as49);
    if ($as50 !== "") {
      return $as50;
    }
  }
  return "";
}
function poster(document) {
  for (let $as51 of htmlNodes(document, tagged("video"))) {
    let $as52 = htmlAttr($as51, "data-poster");
    if ($as52 !== "") {
      return $as52;
    }
  }
  return "";
}
function cardImage(card) {
  let $as53 = null;
  for (let $as54 of htmlNodes(card, tagged("img"))) {
    let $as55 = htmlAttr($as54, "data-src");
    if ($as55 !== "" && !$as55.startsWith("data:")) {
      return $as54;
    }
    if ($as53 === null) {
      let $as56 = htmlAttr($as54, "src");
      if ($as56 !== "" && !$as56.startsWith("data:")) {
        $as53 = $as54;
      }
    }
  }
  return $as53;
}
function parseCards(document) {
  let $as57 = htmlNodes(document, node => node.tag === "div" && htmlClass(node, "thumbnail") && htmlClass(node, "group"));
  let $as58 = [];
  let $as59 = /* @__PURE__ */new Set();
  for (let $as60 of $as57) {
    if ($as58.length >= 500) {
      break;
    }
    let $as61 = "";
    for (let $as66 of htmlNodes($as60, tagged("a"))) {
      $as61 = cardSlug(htmlAttr($as66, "href"));
      if ($as61 !== "") {
        break;
      }
    }
    if ($as61 === "" || $as59.has($as61)) {
      continue;
    }
    let $as62 = cardImage($as60);
    let $as63 = htmlText(htmlFirstClass($as60, "my-2"));
    if ($as63 === "" && $as62 !== null) {
      $as63 = htmlAttr($as62, "alt").trim();
    }
    if ($as63 === "") {
      $as63 = $as61.toUpperCase();
    }
    let $as64 = $as62 === null ? "" : coverAddress(firstNonEmpty(htmlAttr($as62, "data-src"), htmlAttr($as62, "src")));
    let $as65 = htmlNodes($as60, node => node.tag === "span" && htmlClass(node, "absolute"))[0];
    $as59.add($as61);
    $as58.push({
      id: host.dramaId($as61),
      source: host.source,
      sourceId: $as61,
      title: truncate($as63, 512),
      name: truncate($as63, 512),
      cover: $as64,
      coverUrl: $as64,
      channelName: $as2,
      categoryName: "\u89C6\u9891",
      remark: truncate($as65 ? htmlText($as65) : "", 32)
    });
  }
  return $as58;
}
function hasMorePages(document, page) {
  let $as67 = 0;
  for (let $as68 of htmlNodes(document, tagged("a"))) {
    let $as69 = htmlAttr($as68, "href").match($as6);
    if ($as69) {
      $as67 = Math.max($as67, parseInt($as69[1], 10));
    }
  }
  return $as67 > page;
}
function tagsOf(document) {
  let $as70 = [];
  for (let $as71 of htmlNodes(document, tagged("a"))) {
    if (genreSlug(htmlAttr($as71, "href")) === "") {
      continue;
    }
    let $as72 = htmlText($as71);
    if ($as72 === "" || $as70.includes($as72) || Array.from($as72).length > 48) {
      continue;
    }
    $as70.push($as72);
    if ($as70.length >= 16) {
      break;
    }
  }
  return $as70;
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
  let $as73 = parseInt(match[2], 10);
  let $as74 = parseInt(match[3], 10);
  if (!($as73 >= 2 && $as73 <= 64) || !($as74 >= 1 && $as74 <= 1024)) {
    return "";
  }
  let $as75 = match[1].replace(/\\'/g, "'").replace(/\\\\/g, "\\");
  let $as76 = match[4].split("|");
  for (let $as77 = $as74 - 1; $as77 >= 0; $as77--) {
    if ($as77 >= $as76.length || $as76[$as77] === "") {
      continue;
    }
    let $as78 = new RegExp("\\b" + symbol($as77, $as73) + "\\b", "g");
    $as75 = $as75.replace($as78, () => $as76[$as77]);
  }
  return $as75;
}
function mediaAddress(body) {
  for (let $as80 of body.matchAll($as8)) {
    let $as81 = unpack($as80).match($as7);
    if ($as81) {
      return $as81[0];
    }
  }
  let $as79 = body.match($as7);
  return $as79 ? $as79[0] : "";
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
  let $as82 = $as0 + "/cn/new";
  if (query !== "") {
    $as82 = $as0 + "/cn/search/" + pathEscape(query);
  } else if (category !== "") {
    $as82 = $as0 + "/cn/genres/" + pathEscape(category);
  }
  let $as83 = fetchDocument($as82 + "?page=" + page);
  let $as84 = parseCards($as83);
  let $as85 = hasMorePages($as83, page);
  if ($as84.length === 0 && ($as85 || page === 1 && query === "" && category === "")) {
    throw new Error("MissAV \u672A\u8FD4\u56DE\u5E94\u6709\u7684\u76EE\u5F55\u9875\uFF0C\u8BF7\u91CD\u8BD5");
  }
  return {
    items: $as84,
    hasMore: $as85
  };
}
module.exports = {
  validCategory,
  categories() {
    let $as86 = fetchDocument($as0 + "/cn/genres");
    let $as87 = [];
    let $as88 = {};
    for (let $as89 of htmlNodes($as86, tagged("a"))) {
      let $as90 = genreSlug(htmlAttr($as89, "href"));
      if ($as90 === "" || !validCategory($as90)) {
        continue;
      }
      let $as91 = htmlText($as89);
      if ($as91 === "") {
        continue;
      }
      if (!Reflect.apply(Object.prototype.hasOwnProperty, $as88, [$as90])) {
        $as88[$as90] = $as91;
        $as87.push($as90);
      } else if (Array.from($as91).length < Array.from($as88[$as90]).length) {
        $as88[$as90] = $as91;
      }
    }
    return $as87.slice(0, 200).map(slug => ({
      id: slug,
      name: truncate($as88[slug], 48)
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
    let $as92 = $as0 + "/cn/" + sourceId;
    let $as93 = fetchDocument($as92);
    let $as94 = metadataOf($as93);
    let $as95 = firstNonEmpty(heading($as93), $as94["og:title"], $as94["twitter:title"]);
    if ($as95 === "") {
      throw new Error("MissAV \u8BE6\u60C5\u7F3A\u5C11\u89C6\u9891\u6807\u9898");
    }
    let $as96 = firstNonEmpty($as94["og:description"], $as94["description"]);
    let $as97 = coverAddress(firstNonEmpty($as94["og:image"], $as94["twitter:image"], poster($as93)));
    let $as98 = {
      id: host.dramaId(sourceId),
      source: host.source,
      sourceId,
      title: truncate($as95, 512),
      name: truncate($as95, 512),
      desc: truncate($as96, 12e3),
      intro: truncate($as96, 12e3),
      cover: $as97,
      coverUrl: $as97,
      channelName: $as2,
      categoryName: "\u89C6\u9891",
      onlineDate: releaseDate($as94["og:video:release_date"]),
      tags: tagsOf($as93),
      totalEpisode: 1,
      episodeCount: 1
    };
    let $as99 = {
      id: host.chapterId(sourceId, sourceId),
      source: host.source,
      title: "\u6B63\u7247",
      currentEpisode: 1,
      videoUrl: "missav-play://" + sourceId,
      pageUrl: $as92,
      referer: $as92
    };
    return {
      drama: $as98,
      chapters: [$as99]
    };
  },
  resolveMedia(task) {
    let $as100 = host.source + ":";
    let $as101 = task.dramaId.startsWith($as100) ? task.dramaId.slice($as100.length).trim() : "";
    if (!$as3.test($as101) || !task.chapter.id.startsWith(host.chapterId($as101, ""))) {
      throw new Error("MissAV \u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as102 = $as0 + "/cn/" + $as101;
    let $as103 = host.fetchText({
      url: $as102,
      referer: $as0 + "/",
      userAgent: $as1
    }).body;
    let $as104 = mediaAddress($as103);
    if ($as104 === "") {
      throw new Error("MissAV \u9875\u9762\u91CC\u672A\u89E3\u6790\u5230\u64AD\u653E\u5730\u5740");
    }
    return host.prepareWebMedia({
      url: $as104,
      referer: $as102
    }, $as2);
  }
};
