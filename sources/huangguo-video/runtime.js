let $as0 = "https://huangguoai.world";
let $as1 = ["https://huangguoai.fit", "https://huangguo.video"];
let $as2 = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.6 Mobile/15E148 Safari/604.1";
let $as3 = "huangguo.video";
let $as4 = ["huangguo-video", "huangguo.video"];
let $as5 = /<article\b[^>]*class=["'][^"']*\bvideo-card\b[^"']*["'][^>]*>[\s\S]*?<\/article>/gi;
let $as6 = /<p\b[^>]*class=["'][^"']*\bfont-mono-meta\b[^"']*["'][^>]*>([\s\S]*?)<\/p>/i;
let $as7 = /<\/h1>[\s\S]*?<p\b[^>]*class=["'][^"']*\bfont-mono-meta\b[^"']*["'][^>]*>([\s\S]*?)<\/p>/i;
let $as8 = /<article\b[^>]*>[\s\S]*?<\/article>/gi;
let $as9 = /<a\b[^>]*href=["']([^"']*\/(?:series|video)\/([^"'/?#]+)[^"']*)["'][^>]*>[\s\S]*?<\/a>/i;
let $as10 = new RegExp($as9.source, "gi");
let $as11 = /data-hls=["']([^"']+)["']/i;
let $as12 = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
let $as13 = /<meta\b[^>]*>/gi;
let $as14 = /<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>|<style\b[^>]*>[\s\S]*?<\/style\s*>/gi;
let $as15 = /<(\/?)([a-z][a-z0-9:-]*)\b(?:[^<>"']|"[^"]*"|'[^']*')*>/gi;
let $as16 = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
let $as17 = /<title[^>]*>([\s\S]*?)<\/title>/i;
let $as18 = /<h1[^>]*>([\s\S]*?)<\/h1>/i;
let $as19 = /<meta\b[^>]*property=["']og:title["'][^>]*content=["']([^"']+)["'][^>]*>/i;
let $as20 = /<meta\b[^>]*(?:name|property)=["'](?:description|og:description)["'][^>]*content=["']([^"']+)["'][^>]*>/i;
let $as21 = /<[^>]+class=["'][^"']*hg-tag[^"']*["'][^>]*>([\s\S]*?)<\/[^>]+>/gi;
let $as22 = /(?:第\s*0*(\d+)\s*(?:集|话|期)|(?:更新至|共|全)\s*0*(\d+)\s*(?:集|话|期)|(?:episode|ep)\s*#?\s*0*(\d+))/i;
let $as23 = /[0-9]+(?:\.[0-9]+)?\s*[w万]?\s*次播放/i;
let $as24 = /\d{4}-\d{1,2}-\d{1,2}/;
let $as25 = /(?:全\s*\d+\s*集|\d+\s*集全|已完结|大结局)/;
let $as26 = /^[a-zA-Z0-9_-]{1,100}$/;
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function firstNonEmpty(...values) {
  for (let $as27 of values) {
    if (typeof $as27 === "string" && $as27.trim() !== "") {
      return $as27.trim();
    }
  }
  return "";
}
function htmlUnescape(text) {
  let $as28 = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: "\xA0"
  };
  return text.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (entity, body) => {
    if (body[0] === "#") {
      let $as29 = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return $as29 > 0 && $as29 <= 1114111 ? String.fromCodePoint($as29) : entity;
    }
    return Reflect.apply(Object.prototype.hasOwnProperty, $as28, [body]) ? $as28[body] : entity;
  });
}
function cleanText(text) {
  text = text.replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<style\b[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ");
  return htmlUnescape(text).replace(/[\t\n\f\r ]+/g, " ").trim();
}
function quoteMeta(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function allMatches(pattern, text) {
  let $as30 = [];
  pattern.lastIndex = 0;
  let $as31;
  while (($as31 = pattern.exec(text)) !== null) {
    $as30.push($as31);
    if ($as31[0] === "") {
      pattern.lastIndex++;
    }
  }
  return $as30;
}
function extractAttr(block, ...names) {
  for (let $as32 of names) {
    let $as33 = block.match(new RegExp("\\b" + quoteMeta($as32) + `\\s*=\\s*["']([^"']+)["']`, "i"));
    if ($as33) {
      return htmlUnescape($as33[1]).trim();
    }
  }
  return "";
}
function classText(raw, className) {
  if (className === "") {
    return "";
  }
  let $as34 = raw.match(new RegExp(`<[^>]+class=["'][^"']*` + quoteMeta(className) + `[^"']*["'][^>]*>([\\s\\S]*?)</[^>]+>`, "i"));
  return $as34 ? cleanText($as34[1]) : "";
}
function pageTitle(body) {
  let $as35 = body.match($as18);
  if ($as35) {
    let $as38 = cleanText($as35[1]);
    if ($as38 !== "") {
      return $as38;
    }
  }
  let $as36 = body.match($as19);
  if ($as36) {
    let $as39 = htmlUnescape($as36[1]).trim();
    if ($as39 !== "") {
      return $as39;
    }
  }
  let $as37 = body.match($as17);
  return $as37 ? cleanText($as37[1]) : "";
}
function pageDescription(body) {
  let $as40 = body.match($as20);
  return $as40 ? htmlUnescape($as40[1]).trim() : "";
}
function pageTags(body) {
  let $as41 = [];
  for (let $as42 of allMatches($as21, body)) {
    let $as43 = cleanText($as42[1]);
    if ($as43 !== "" && !$as41.includes($as43)) {
      $as41.push($as43);
    }
  }
  return $as41;
}
function releaseStatusFromRemark(remark) {
  if (remark.includes("\u672A\u5B8C\u7ED3") || remark.includes("\u66F4\u65B0\u81F3") || remark.includes("\u8FDE\u8F7D")) {
    return "ongoing";
  }
  if ($as25.test(remark) || remark.includes("\u5B8C\u7ED3")) {
    return "finished";
  }
  return "unknown";
}
function episodeIndex(text, fallback) {
  let $as44 = text.match($as22);
  if ($as44) {
    for (let $as45 of $as44.slice(1)) {
      if ($as45 !== void 0 && $as45 !== "") {
        let $as46 = parseInt($as45, 10);
        if ($as46 > 0) {
          return $as46;
        }
      }
    }
  }
  return fallback;
}
function normalizeViews(text) {
  text = text.trim();
  if (text === "") {
    return "";
  }
  if (text.includes("\u6B21\u64AD\u653E")) {
    return text;
  }
  if (/[w万]/.test(text.toLowerCase())) {
    return text + "\u6B21\u64AD\u653E";
  }
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(text)) {
    return text;
  }
  let $as47 = Number(text);
  return $as47 <= 0 ? "" : String($as47) + "\u6B21\u64AD\u653E";
}
function firstMatchText(pattern, text) {
  let $as48 = text.match(pattern);
  return $as48 ? $as48[0].trim() : "";
}
function pad2(value) {
  return value < 10 ? "0" + value : String(value);
}
function normalizeDate(text) {
  let $as49 = String(text).trim().match(/\d{4}-\d{1,2}-\d{1,2}/g) || [];
  for (let $as50 of $as49) {
    let [$as51, $as52, $as53] = $as50.split("-").map(part => parseInt(part, 10));
    if ($as51 >= 2e3 && $as51 <= 2100 && $as52 >= 1 && $as52 <= 12 && $as53 >= 1 && $as53 <= 31) {
      return $as51 + "-" + pad2($as52) + "-" + pad2($as53);
    }
  }
  return "";
}
function validDate(date) {
  let [$as54, $as55, $as56] = date.split("-").map(part => parseInt(part, 10));
  let $as57 = new Date(Date.UTC($as54, $as55 - 1, $as56));
  return $as57.getUTCFullYear() === $as54 && $as57.getUTCMonth() === $as55 - 1 && $as57.getUTCDate() === $as56;
}
function releaseDate(value) {
  value = String(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) {
    let $as59 = Date.parse(value.replace(/(\.\d{3})\d+/, "$1"));
    if (!isNaN($as59)) {
      let $as60 = new Date($as59 + 8 * 3600 * 1e3);
      value = $as60.getUTCFullYear() + "-" + pad2($as60.getUTCMonth() + 1) + "-" + pad2($as60.getUTCDate());
    }
  }
  let $as58 = normalizeDate(value);
  return $as58 !== "" && validDate($as58) ? $as58 : "";
}
function parseAddress(raw) {
  try {
    return host.parseUrl(raw);
  } catch ($as61) {
    return null;
  }
}
function httpAddress(raw) {
  let $as62 = parseAddress(String(raw).trim());
  return $as62 !== null && ($as62.scheme === "http" || $as62.scheme === "https") && $as62.hostname !== "" && !$as62.userInfo;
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
  let $as63 = parseAddress(ref);
  if (!$as63) {
    return ref;
  }
  let $as64 = $as63.href;
  if ($as63.scheme === "") {
    try {
      $as64 = host.resolveUrl(base, ref);
    } catch ($as65) {
      return ref;
    }
  }
  return $as64.replace(/^http:/, "https:");
}
function goUnquote(text) {
  if (text.includes("\n")) {
    return null;
  }
  let $as66 = {
    a: 7,
    b: 8,
    f: 12,
    n: 10,
    r: 13,
    t: 9,
    v: 11,
    "\\": 92,
    '"': 34
  };
  let $as67 = [];
  let $as68 = value => {
    for (let $as69 of host.utf8Encode(value)) {
      $as67.push($as69);
    }
  };
  for (let $as70 = 0; $as70 < text.length; $as70++) {
    let $as71 = text[$as70];
    if ($as71 === '"') {
      return null;
    }
    if ($as71 !== "\\") {
      $as68($as71);
      continue;
    }
    let $as72 = text[++$as70];
    if ($as72 === void 0) {
      return null;
    }
    if (Reflect.apply(Object.prototype.hasOwnProperty, $as66, [$as72])) {
      $as67.push($as66[$as72]);
    } else if ($as72 === "x") {
      let $as73 = text.slice($as70 + 1, $as70 + 3);
      if (!/^[0-9a-fA-F]{2}$/.test($as73)) {
        return null;
      }
      $as67.push(parseInt($as73, 16));
      $as70 += 2;
    } else if ($as72 === "u" || $as72 === "U") {
      let $as74 = $as72 === "u" ? 4 : 8;
      let $as75 = text.slice($as70 + 1, $as70 + 1 + $as74);
      let $as76 = /^[0-9a-fA-F]+$/.test($as75) && $as75.length === $as74 ? parseInt($as75, 16) : -1;
      if ($as76 < 0 || $as76 > 1114111 || $as76 >= 55296 && $as76 <= 57343) {
        return null;
      }
      $as68(String.fromCodePoint($as76));
      $as70 += $as74;
    } else if ($as72 >= "0" && $as72 <= "7") {
      let $as77 = text.slice($as70, $as70 + 3);
      if (!/^[0-7]{3}$/.test($as77) || parseInt($as77, 8) > 255) {
        return null;
      }
      $as67.push(parseInt($as77, 8));
      $as70 += 2;
    } else {
      return null;
    }
  }
  return host.utf8Decode($as67);
}
function normalizeMediaUrl(pageUrl, raw) {
  raw = htmlUnescape(String(raw || "")).trim().replace(/^[ \t\r\n"']+|[ \t\r\n"']+$/g, "");
  if (raw === "") {
    return "";
  }
  let $as78 = goUnquote(raw.replace(/"/g, '\\"'));
  if ($as78 !== null) {
    raw = $as78;
  }
  raw = raw.replace(/\\\//g, "/");
  let $as79 = resolveUrl(pageUrl, raw);
  let $as80 = $as79.toLowerCase();
  return $as80.includes(".m3u8") || $as80.includes(".mp4") ? $as79 : "";
}
function coverAddress(value, pageUrl) {
  if (Array.isArray(value)) {
    for (let $as81 of value) {
      let $as82 = coverAddress($as81, pageUrl);
      if ($as82 !== "") {
        return $as82;
      }
    }
  } else if (isRecord(value)) {
    for (let $as83 of ["url", "contentUrl", "thumbnailUrl"]) {
      let $as84 = coverAddress(value[$as83], pageUrl);
      if ($as84 !== "") {
        return $as84;
      }
    }
  } else if (typeof value === "string" && value.trim() !== "") {
    let $as85;
    try {
      $as85 = host.resolveUrl(pageUrl, value.trim());
    } catch ($as86) {
      return "";
    }
    if (httpAddress($as85)) {
      return $as85;
    }
  }
  return "";
}
function percentDecode(text, plusIsSpace) {
  if (/%(?![0-9a-fA-F]{2})/.test(text)) {
    return null;
  }
  let $as87 = [];
  for (let $as88 = 0; $as88 < text.length; $as88++) {
    let $as89 = text[$as88];
    if ($as89 === "%") {
      $as87.push(parseInt(text.slice($as88 + 1, $as88 + 3), 16));
      $as88 += 2;
    } else if (plusIsSpace && $as89 === "+") {
      $as87.push(32);
    } else {
      for (let $as90 of host.utf8Encode($as89)) {
        $as87.push($as90);
      }
    }
  }
  return host.utf8Decode($as87);
}
function queryValue(query, name) {
  for (let $as91 of query.split("&")) {
    if ($as91 === "" || $as91.includes(";")) {
      continue;
    }
    let $as92 = $as91.indexOf("=");
    let $as93 = percentDecode($as92 < 0 ? $as91 : $as91.slice(0, $as92), true);
    let $as94 = percentDecode($as92 < 0 ? "" : $as91.slice($as92 + 1), true);
    if ($as93 === name && $as94 !== null) {
      return $as94;
    }
  }
  return "";
}
function queryEscape(text) {
  return encodeURIComponent(text).replace(/[!'()*]/g, character => "%" + character.charCodeAt(0).toString(16).toUpperCase()).replace(/%20/g, "+");
}
function validCategory(category) {
  return /^[+-]?\d+$/.test(category) && parseInt(category, 10) > 0;
}
function fetchText(address, referer) {
  return fetchTextMirrors(address, {
    referer
  }).body;
}
function fetchTextMirrors(address, options) {
  let $as95 = [$as0].concat($as1);
  for (let $as97 of $as95) {
    if (address.startsWith($as97)) {
      address = $as0 + address.slice($as97.length);
      break;
    }
  }
  let $as96 = null;
  for (let $as98 of $as95) {
    let $as99 = $as98 !== $as0 && address.startsWith($as0) ? $as98 + address.slice($as0.length) : address;
    try {
      return host.fetchText(Object.assign({
        url: $as99,
        timeoutMs: 8e3
      }, options));
    } catch ($as100) {
      let $as101 = $as100 && $as100.sourceCode ? String($as100.sourceCode) : "";
      if ($as101 !== "SOURCE_NETWORK" && $as101 !== "SOURCE_TIMEOUT") {
        throw $as100;
      }
      $as96 = $as100;
    }
  }
  throw $as96 === null ? new Error("\u9EC4\u679C\u89C6\u9891\u7AD9\u70B9\u6682\u4E0D\u53EF\u8FBE") : $as96;
}
function cleanId(text) {
  text = htmlUnescape(text).trim().replace(/^[ /\t\r\n"']+|[ /\t\r\n"']+$/g, "");
  let $as102 = text.search(/[?#]/);
  return $as102 < 0 ? text : text.slice(0, $as102);
}
function videoSourceId(href) {
  let $as103 = parseAddress(htmlUnescape(href));
  let $as104 = ($as103 ? $as103.path : href).replace(/^\/+|\/+$/g, "");
  let $as105 = $as104.split("/");
  for (let $as106 = 0; $as106 + 1 < $as105.length; $as106++) {
    if ($as105[$as106] === "series" || $as105[$as106] === "video") {
      let $as107 = cleanId($as105[$as106 + 1]);
      return $as107 === "" ? "" : $as105[$as106] + "/" + $as107;
    }
  }
  return "";
}
function dataHls(raw, pageUrl) {
  let $as108 = raw.match($as11);
  return $as108 ? normalizeMediaUrl(pageUrl, $as108[1]) : "";
}
function elementBlock(raw, start, end, tag) {
  let $as109 = 1;
  let $as110 = raw.slice(end);
  for (let $as111 of allMatches($as15, $as110)) {
    if ($as111[2].toLowerCase() !== tag.toLowerCase()) {
      continue;
    }
    if ($as111[1] !== "") {
      $as109--;
    } else if (!$as111[0].trim().endsWith("/>")) {
      $as109++;
    }
    if ($as109 === 0) {
      return raw.slice(start, end + $as111.index + $as111[0].length);
    }
  }
  return raw.slice(start, end);
}
function classBlock(raw, className) {
  for (let $as112 of allMatches($as15, raw)) {
    if ($as112[1] !== "") {
      continue;
    }
    if (extractAttr($as112[0], "class").split(/[\t\n\f\r ]+/).includes(className)) {
      return elementBlock(raw, $as112.index, $as112.index + $as112[0].length, $as112[2]);
    }
  }
  return "";
}
function stringField(value) {
  return value === void 0 || value === null || typeof value === "string";
}
function jsonLdEntry(value) {
  if (value === null) {
    return {};
  }
  if (!isRecord(value) || !["@type", "@id", "url", "name", "datePublished", "uploadDate"].every(key => stringField(value[key]))) {
    return null;
  }
  return value;
}
function jsonLdRows(text) {
  let $as113;
  try {
    $as113 = JSON.parse(text);
  } catch ($as117) {
    return null;
  }
  let $as114 = jsonLdEntry($as113);
  if ($as114 === null) {
    return null;
  }
  let $as115 = $as114["@graph"];
  let $as116 = [];
  if ($as115 !== void 0 && $as115 !== null) {
    if (!Array.isArray($as115)) {
      return null;
    }
    for (let $as118 of $as115) {
      let $as119 = jsonLdEntry($as118);
      if ($as119 === null) {
        return null;
      }
      $as116.push($as119);
    }
  }
  $as116.push($as114);
  return $as116;
}
function sameSourceHost(address) {
  return $as4.includes(address.hostname.toLowerCase());
}
function sortDetail(body, pageUrl, patch) {
  let $as120 = parseAddress(pageUrl);
  let $as121 = path => path.replace(/\/+$/, "");
  let $as122 = false;
  for (let $as124 of allMatches($as12, body)) {
    let $as125 = jsonLdRows($as124[1]);
    if ($as125 === null) {
      continue;
    }
    for (let $as126 of $as125) {
      let $as127 = $as126["@type"] || "";
      if (!["WebPage", "VideoObject", "TVSeries", "Movie"].includes($as127)) {
        continue;
      }
      let $as128 = $as126.name || "";
      let $as129 = parseAddress(firstNonEmpty($as126.url || "", $as126["@id"] || ""));
      if (!$as129 || $as129.host !== "" && $as129.host.toLowerCase() !== $as120.host.toLowerCase() && !sameSourceHost($as129) || $as121($as129.path) !== $as121($as120.path) || $as128 === "") {
        continue;
      }
      $as122 = true;
      patch.title = $as128;
      let $as130 = firstNonEmpty(coverAddress($as126.image, pageUrl), coverAddress($as126.thumbnailUrl, pageUrl));
      if ($as130 !== "") {
        patch.cover = $as130;
        patch.coverUrl = $as130;
      }
      let $as131 = releaseDate(firstNonEmpty($as126.uploadDate || "", $as126.datePublished || ""));
      if ($as131 !== "" && (!patch.onlineDate || $as127 === "VideoObject")) {
        patch.onlineDate = $as131;
      }
    }
  }
  if (!$as122) {
    throw new Error("\u9EC4\u679C\u8BE6\u60C5\u6CA1\u6709\u8FD4\u56DE\u6240\u8BF7\u6C42\u5267\u96C6\u7684\u5143\u6570\u636E");
  }
  if (!patch.cover) {
    for (let $as132 of allMatches($as13, body)) {
      if (extractAttr($as132[0], "property", "name").toLowerCase() === "og:image") {
        let $as133 = coverAddress(extractAttr($as132[0], "content"), pageUrl);
        if ($as133 !== "") {
          patch.cover = $as133;
          patch.coverUrl = $as133;
          break;
        }
      }
    }
  }
  let $as123 = cleanText(classBlock(body.replace($as14, ""), "hg-web-detail__meta"));
  patch.views = normalizeViews(firstMatchText($as23, $as123));
  if (!patch.onlineDate && $as123.includes("\u4E0A\u7EBF")) {
    patch.onlineDate = releaseDate(firstMatchText($as24, $as123));
  }
  return patch;
}
function detailMetadata(body, pageUrl, sourceId) {
  let $as134 = {
    id: host.dramaId(sourceId),
    source: host.source,
    sourceId,
    title: firstNonEmpty(pageTitle(body), "\u77ED\u5267"),
    desc: pageDescription(body),
    tags: pageTags(body)
  };
  try {
    $as134 = sortDetail(body, pageUrl, Object.assign({}, $as134));
  } catch ($as136) {
    $as134 = Object.assign({}, $as134);
  }
  $as134.name = $as134.title;
  $as134.intro = $as134.desc;
  let $as135 = cleanText(classBlock(body.replace($as14, ""), "hg-web-detail__meta"));
  $as134.releaseStatus = releaseStatusFromRemark($as135);
  if ($as134.releaseStatus === "unknown" && !sourceId.startsWith("video/")) {
    let $as137 = body.match($as7);
    if ($as137) {
      $as134.releaseStatus = releaseStatusFromRemark(cleanText($as137[1]));
    }
  }
  return $as134;
}
function displayTitle(drama) {
  if ((drama.title || "").trim() !== "") {
    return drama.title;
  }
  if ((drama.name || "").trim() !== "") {
    return drama.name;
  }
  return "\u77ED\u5267";
}
function parseCards(raw, pageUrl) {
  let $as138 = allMatches($as5, raw).map(match => match[0]);
  if ($as138.length === 0) {
    $as138 = allMatches($as8, raw).map(match => match[0]).filter(block => block.toLowerCase().includes("video-card"));
  }
  let $as139 = /* @__PURE__ */new Set();
  let $as140 = [];
  for (let $as141 of $as138) {
    let $as142 = $as141.match($as9);
    if (!$as142) {
      continue;
    }
    let $as143 = videoSourceId($as142[1]);
    if ($as143 === "" || $as139.has($as143)) {
      continue;
    }
    $as139.add($as143);
    let $as144 = firstNonEmpty(extractAttr($as141, "title", "alt", "aria-label"), cleanText($as141));
    let $as145 = resolveUrl(pageUrl, extractAttr($as141, "data-src", "data-original", "src"));
    let $as146 = $as143.startsWith("series/") ? "series" : "video";
    let $as147 = firstNonEmpty(extractAttr($as141, "data-description", "description"), pageDescription($as141));
    let $as148 = "";
    if ($as146 === "series") {
      let $as149 = $as141.match($as6);
      if ($as149) {
        $as148 = releaseStatusFromRemark(cleanText($as149[1]));
      }
    }
    $as140.push({
      id: host.dramaId($as143),
      source: host.source,
      sourceId: $as143,
      title: $as144,
      name: $as144,
      desc: $as147,
      intro: $as147,
      cover: $as145,
      coverUrl: $as145,
      categoryName: $as146,
      channelName: $as3,
      remark: firstNonEmpty(classText($as141, "bg-black/55"), classText($as141, "text-gold-dim")),
      releaseStatus: $as148
    });
  }
  return $as140;
}
function nextUnusedIndex(preferred, used) {
  if (preferred <= 0) {
    preferred = 1;
  }
  if (!used.has(preferred)) {
    return preferred;
  }
  for (let $as150 = 1;; $as150++) {
    if (!used.has($as150)) {
      return $as150;
    }
  }
}
function parseEpisodes(raw, pageUrl) {
  let $as151 = allMatches($as5, raw).map(match => match[0]);
  if ($as151.length === 0) {
    $as151 = allMatches($as10, raw).map(match => match[0]);
  }
  let $as152 = /* @__PURE__ */new Map();
  let $as153 = [];
  let $as154 = false;
  for (let $as157 of $as151) {
    let $as158 = $as157.match($as9);
    if (!$as158) {
      continue;
    }
    let $as159 = videoSourceId($as158[1]);
    if ($as159 === "" || !$as159.startsWith("video/")) {
      continue;
    }
    let $as160 = resolveUrl(pageUrl, $as158[1]);
    let $as161 = firstNonEmpty(extractAttr($as157, "title"), extractAttr($as157, "alt"), cleanText($as157));
    let $as162 = episodeIndex(cleanText($as157), episodeIndex($as161, 0));
    $as154 = $as154 || $as162 > 0;
    let $as163 = {
      key: $as159,
      title: $as161,
      url: $as160,
      index: $as162,
      hls: dataHls($as157, pageUrl)
    };
    if ($as152.has($as160)) {
      let $as164 = $as152.get($as160);
      if ($as153[$as164].index <= 0 && $as162 > 0) {
        $as153[$as164] = $as163;
      }
    } else {
      $as152.set($as160, $as153.length);
      $as153.push($as163);
    }
  }
  let $as155 = [];
  let $as156 = /* @__PURE__ */new Set();
  for (let $as165 of $as153) {
    if ($as154 && $as165.index <= 0) {
      continue;
    }
    $as165.index = nextUnusedIndex($as165.index, $as156);
    $as156.add($as165.index);
    $as155.push($as165);
  }
  return $as155.map((episode, position) => ({
    episode,
    position
  })).sort((left, right) => left.episode.index - right.episode.index || (left.episode.key < right.episode.key ? -1 : left.episode.key > right.episode.key ? 1 : left.position - right.position)).map(entry => entry.episode);
}
function sortChapters(chapters) {
  return chapters.map((chapter, position) => ({
    chapter,
    position
  })).sort((left, right) => left.chapter.currentEpisode - right.chapter.currentEpisode || (left.chapter.id < right.chapter.id ? -1 : left.chapter.id > right.chapter.id ? 1 : left.position - right.position)).map(entry => entry.chapter);
}
function uniqueChapters(chapters) {
  let $as166 = /* @__PURE__ */new Set();
  return chapters.filter((chapter, index) => {
    let $as167 = chapter.id || chapter.videoUrl || "idx_" + index;
    if ($as166.has($as167)) {
      return false;
    }
    $as166.add($as167);
    return true;
  });
}
function fetchDetail(sourceId) {
  sourceId = sourceId.trim().replace(/^\/+|\/+$/g, "");
  if (sourceId === "") {
    throw new Error("empty huangguo-video sourceID");
  }
  let $as168 = sourceId;
  if (!$as168.startsWith("series/") && !$as168.startsWith("video/")) {
    $as168 = "series/" + $as168;
  }
  let $as169 = $as0 + "/" + $as168;
  let $as170 = fetchText($as169, $as0 + "/");
  let $as171 = detailMetadata($as170, $as169, sourceId);
  let $as172 = displayTitle($as171);
  let $as173 = [];
  if ($as168.startsWith("video/")) {
    let $as175 = dataHls($as170, $as169);
    if ($as175 !== "") {
      $as173 = [{
        key: "1",
        title: $as172,
        url: $as169,
        index: 1,
        hls: $as175
      }];
    }
  } else {
    $as173 = parseEpisodes($as170, $as169);
  }
  if ($as173.length === 0) {
    let $as176 = dataHls($as170, $as169);
    if ($as176 !== "") {
      $as173 = [{
        key: "1",
        title: $as172,
        url: $as169,
        index: 1,
        hls: $as176
      }];
    }
  }
  let $as174 = [];
  for (let $as177 of $as173) {
    let $as178 = $as177.index > 0 ? $as177.index : $as174.length + 1;
    $as174.push({
      id: host.chapterId(sourceId, $as177.key || String($as178)),
      source: host.source,
      title: $as177.title.trim() || "\u7B2C" + $as178 + "\u96C6",
      videoUrl: $as177.hls,
      pageUrl: $as177.url,
      currentEpisode: $as178
    });
  }
  return {
    drama: $as171,
    chapters: uniqueChapters(sortChapters($as174))
  };
}
function previewTokenValid(token) {
  return token.length <= 4096 && !/[\r\n\t ]/.test(token);
}
function optionalInteger(value) {
  return value === void 0 || value === null || Number.isInteger(value);
}
function fetchPreviewToken(siteOrigin, referer) {
  let $as179 = new Error("\u9EC4\u679C\u89C6\u9891\u672A\u8FD4\u56DE\u6709\u6548\u64AD\u653E\u51ED\u8BC1\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
  let $as180 = {
    "User-Agent": $as2,
    Referer: referer,
    Accept: "application/json",
    "Accept-Language": "zh-CN,zh;q=0.9",
    "Sec-Fetch-Mode": "cors",
    "Sec-Fetch-Dest": "empty"
  };
  let $as181 = parseAddress(referer);
  if ($as181 && $as181.host !== "") {
    $as180.Origin = $as181.scheme + "://" + $as181.host;
  }
  let $as182 = host.fetch({
    method: "GET",
    url: siteOrigin + "/api/preview-token",
    headers: $as180,
    limit: 16 << 10,
    timeoutMs: 12e3,
    followRedirects: true
  });
  let $as183;
  try {
    $as183 = JSON.parse($as182.body);
  } catch ($as186) {
    throw $as179;
  }
  if ($as183 === null) {
    $as183 = {};
  }
  if ($as182.status !== 200 || !isRecord($as183) || !($as183.ok === void 0 || $as183.ok === null || typeof $as183.ok === "boolean") || !stringField($as183.token) || !optionalInteger($as183.expires_at) || !optionalInteger($as183.expires_in) || $as183.ok !== true || !$as183.token || !previewTokenValid($as183.token)) {
    throw $as179;
  }
  let $as184 = Date.now();
  let $as185 = $as184 + Math.max(30, Math.min($as183.expires_in || 0, 1800)) * 1e3;
  if ($as183.expires_at > 0) {
    $as185 = $as183.expires_at * 1e3;
  }
  if ($as185 <= $as184) {
    throw new Error("\u9EC4\u679C\u89C6\u9891\u8FD4\u56DE\u7684\u64AD\u653E\u51ED\u8BC1\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u8BD5\uFF1B\u53CD\u590D\u51FA\u73B0\u65F6\u8BF7\u68C0\u67E5\u8BBE\u5907\u65F6\u95F4");
  }
  return {
    token: $as183.token,
    expires: $as185
  };
}
function cachedToken(siteOrigin) {
  let $as187 = host.cacheGet("preview:" + siteOrigin);
  if ($as187 === null) {
    return null;
  }
  let $as188 = JSON.parse($as187);
  return Date.now() + 15e3 < $as188.expires ? $as188 : null;
}
function addressOrigin(address) {
  let $as189 = parseAddress(address);
  return $as189.scheme + "://" + $as189.host;
}
module.exports = {
  validCategory,
  categories() {
    let $as190 = fetchText($as0 + "/videos", $as0 + "/");
    let $as191 = [];
    let $as192 = /* @__PURE__ */new Set();
    for (let $as193 of allMatches($as16, $as190)) {
      let $as194 = htmlUnescape(extractAttr("<a " + $as193[1] + ">", "href"));
      let $as195 = parseAddress($as194);
      if (!$as195 || $as195.path !== "" && $as195.path.replace(/\/+$/, "") !== "/videos") {
        continue;
      }
      let $as196 = queryValue($as195.query, "category");
      let $as197 = htmlUnescape($as193[2].replace(/<[^>]*>/g, "")).trim();
      if ($as196 === "" || $as196.length > 128 || /[|/\\\u0000\r\n]/.test($as196) || !validCategory($as196) || $as192.has($as196) || $as197 === "" || Array.from($as197).length > 24) {
        continue;
      }
      $as192.add($as196);
      $as191.push({
        id: $as196,
        name: $as197
      });
    }
    return $as191;
  },
  catalogPage(page, category) {
    let $as198 = $as0 + "/videos?page=" + page;
    if (category !== "") {
      $as198 += "&category=" + queryEscape(category);
    }
    let $as199 = parseCards(fetchText($as198, $as0 + "/"), $as198);
    return {
      items: $as199,
      hasMore: $as199.length >= 20
    };
  },
  detail(sourceId) {
    return fetchDetail(sourceId);
  },
  resolveMedia(task) {
    let $as200 = task.chapter;
    if (!$as200.pageUrl) {
      let $as202 = task.dramaId.trim();
      let $as203 = $as202.indexOf(":");
      let $as204 = $as203 < 0 ? "" : $as202.slice($as203 + 1).trim();
      if ($as203 >= 0 && $as204 !== "" && $as202.slice(0, $as203).trim().toLowerCase() === host.source) {
        let $as205;
        try {
          $as205 = fetchDetail($as204).chapters;
        } catch ($as207) {
          throw new Error("\u5237\u65B0\u65E7\u4EFB\u52A1\u64AD\u653E\u5730\u5740\u5931\u8D25: " + $as207.message);
        }
        let $as206 = $as205.find(item => item.id === $as200.id);
        if (!$as206) {
          throw new Error("\u539F\u7AE0\u8282\u5DF2\u53D8\u5316\uFF0C\u8BF7\u66F4\u65B0\u8BE5\u5408\u96C6\u540E\u91CD\u65B0\u4E0B\u8F7D");
        }
        $as200 = $as206;
      }
    }
    let $as201 = {
      url: $as200.videoUrl,
      referer: firstNonEmpty($as200.referer || "", $as0 + "/")
    };
    if ($as200.pageUrl) {
      let $as208 = fetchTextMirrors($as200.pageUrl, {
        referer: $as201.referer
      });
      $as201.url = dataHls($as208.body, $as208.url);
      $as201.referer = $as208.url;
    }
    return host.finishMedia($as201);
  },
  coverAddress(drama, sourceId) {
    let $as209 = sourceId.split("/");
    if ($as209.length === 1) {
      $as209 = ["series", sourceId];
    }
    if ($as209.length !== 2 || $as209[0] !== "series" && $as209[0] !== "video" || !$as26.test($as209[1])) {
      throw new Error("\u65E0\u6548\u7684\u9EC4\u679C\u5267\u96C6 ID");
    }
    let $as210 = $as0 + "/" + $as209[0] + "/" + encodeURIComponent($as209[1]);
    let $as211 = fetchText($as210, $as0 + "/");
    return sortDetail($as211, $as210, {
      id: drama.id,
      source: host.source,
      sourceId
    }).cover || "";
  },
  mediaAuthorization(address, referer) {
    let $as212 = addressOrigin(address);
    let $as213 = cachedToken($as212);
    if ($as213 === null) {
      $as213 = host.exclusive(() => {
        let $as214 = cachedToken($as212);
        if ($as214 !== null) {
          return $as214;
        }
        let $as215 = fetchPreviewToken($as212, referer);
        host.cacheSet("preview:" + $as212, JSON.stringify($as215), 0);
        return $as215;
      });
    }
    return {
      header: "X-Preview-Token",
      value: $as213.token
    };
  },
  rejectMediaAuthorization(address, value) {
    let $as216 = "preview:" + addressOrigin(address);
    let $as217 = host.cacheGet($as216);
    if ($as217 !== null && JSON.parse($as217).token === value) {
      host.cacheSet($as216, null, 0);
    }
  }
};
