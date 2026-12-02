let $as0 = "https://bh4066.top";
let $as1 = "https://beabox.cc";
let $as2 = "https://beabox.live";
let $as3 = ["bh4066.top"];
let $as4 = "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";
let $as5 = host.hexDecode("f6322fa1c064370ea40c8cdc20649f8e");
let $as6 = "tag:";
let $as7 = 20;
let $as8 = 30 * 60 * 1e3;
let $as9 = 60 * 1e3;
let $as10 = 20 * 1024 * 1024;
let $as11 = 12e3;
let $as12 = "\u7B14\u76D2";
let $as13 = /__ENC_DOMAINS\s*=\s*["']([A-Za-z0-9+/=_-]+)["']/;
let $as14 = /__KEY\s*=\s*["']([^"']+)["']/;
let $as15 = /^[A-Za-z0-9]{1,64}$/;
let $as16 = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?)+$/;
let $as17 = /<\/?em\b[^>]*>/gi;
function truncate(text, limit) {
  let $as18 = text.trim();
  let $as19 = Array.from($as18);
  return $as19.length <= limit ? $as18 : $as19.slice(0, limit).join("") + "...";
}
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function byteLength(text) {
  return host.utf8Encode(text).length;
}
function firstNonEmpty(...values) {
  for (let $as20 of values) {
    if (typeof $as20 === "string" && $as20.trim() !== "") {
      return $as20.trim();
    }
  }
  return "";
}
function mapString(row, ...keys) {
  if (!isRecord(row)) {
    return "";
  }
  for (let $as21 of keys) {
    let $as22 = row[$as21];
    if (typeof $as22 === "string") {
      let $as23 = $as22.trim();
      if ($as23 !== "") {
        return $as23;
      }
    } else if (typeof $as22 === "boolean" || typeof $as22 === "number") {
      return String($as22);
    }
  }
  return "";
}
function mapStringSlice(row, ...keys) {
  let $as24 = [];
  let $as25 = text => {
    text = String(text).trim();
    if (text !== "" && !$as24.includes(text)) {
      $as24.push(text);
    }
  };
  if (!isRecord(row)) {
    return $as24;
  }
  for (let $as26 of keys) {
    let $as27 = row[$as26];
    if (typeof $as27 === "string") {
      for (let $as28 of $as27.split(/[,\/，、]/)) {
        $as25($as28);
      }
    } else if (Array.isArray($as27)) {
      for (let $as29 of $as27) {
        if (isRecord($as29)) {
          let $as30 = mapString($as29, "name", "title", "label", "tag");
          if ($as30 !== "") {
            $as25($as30);
          }
          continue;
        }
        $as25($as29 === null ? "<nil>" : typeof $as29 === "object" ? JSON.stringify($as29) : $as29);
      }
    }
  }
  return $as24;
}
function nativeText(value) {
  if (typeof value === "string") {
    return value.trim();
  }
  if (typeof value === "number") {
    return String(value);
  }
  if (Array.isArray(value)) {
    for (let $as31 of value) {
      let $as32 = nativeText($as31);
      if ($as32 !== "") {
        return $as32;
      }
    }
  } else if (isRecord(value)) {
    for (let $as33 of ["url", "src", "cover", "image", "pic"]) {
      let $as34 = nativeText(value[$as33]);
      if ($as34 !== "") {
        return $as34;
      }
    }
  }
  return "";
}
function webInteger(value, maximum) {
  let $as35 = nativeText(value);
  let $as36 = /^[+-]?\d+$/.test($as35);
  let $as37 = $as36 ? parseInt($as35, 10) : 0;
  return {
    value: $as37,
    valid: $as36 && $as37 >= 0 && $as37 <= maximum
  };
}
function parseInteger(text) {
  return /^[+-]?\d+$/.test(text) ? parseInt(text, 10) : NaN;
}
function htmlUnescape(text) {
  let $as38 = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: "\xA0"
  };
  return text.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (entity, body) => {
    if (body[0] === "#") {
      let $as39 = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return $as39 > 0 && $as39 <= 1114111 ? String.fromCodePoint($as39) : entity;
    }
    return Reflect.apply(Object.prototype.hasOwnProperty, $as38, [body]) ? $as38[body] : entity;
  });
}
function cleanText(text) {
  text = text.replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<style\b[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ");
  return htmlUnescape(text).replace(/[\t\n\f\r ]+/g, " ").trim();
}
function boxText(text) {
  return cleanText(htmlUnescape(htmlUnescape(text)).replace($as17, ""));
}
function parseAddress(raw) {
  try {
    return host.parseUrl(raw);
  } catch ($as40) {
    return null;
  }
}
function httpAddress(raw) {
  let $as41 = parseAddress(String(raw).trim());
  return $as41 !== null && ($as41.scheme === "http" || $as41.scheme === "https") && $as41.hostname !== "" && !$as41.userInfo;
}
function coverAddress(value, pageUrl) {
  if (Array.isArray(value)) {
    for (let $as42 of value) {
      let $as43 = coverAddress($as42, pageUrl);
      if ($as43 !== "") {
        return $as43;
      }
    }
  } else if (isRecord(value)) {
    for (let $as44 of ["url", "contentUrl", "thumbnailUrl"]) {
      let $as45 = coverAddress(value[$as44], pageUrl);
      if ($as45 !== "") {
        return $as45;
      }
    }
  } else if (typeof value === "string" && value.trim() !== "") {
    let $as46;
    try {
      $as46 = host.resolveUrl(pageUrl, value.trim());
    } catch ($as47) {
      return "";
    }
    if (httpAddress($as46)) {
      return $as46;
    }
  }
  return "";
}
function queryEscape(text) {
  return encodeURIComponent(text).replace(/[!'()*]/g, character => "%" + character.charCodeAt(0).toString(16).toUpperCase()).replace(/%20/g, "+");
}
function encodeQuery(params) {
  return Object.keys(params).sort().map(key => queryEscape(key) + "=" + queryEscape(String(params[key]))).join("&");
}
function decodeJson(text) {
  return JSON.parse(host.preserveIntegers(text));
}
function validId(id) {
  return $as15.test(id.trim());
}
function validCategory(category) {
  if (category === "") {
    return true;
  }
  if (!category.startsWith($as6)) {
    return false;
  }
  let $as48 = category.slice($as6.length).trim();
  return $as48 !== "" && Array.from($as48).length <= 24 && !/[|/\\\u0000\r\n]/.test($as48);
}
function tagName(category) {
  return (category.startsWith($as6) ? category.slice($as6.length) : category).trim();
}
function siteUrl(raw) {
  let $as49 = parseAddress(String(raw || "").trim());
  if (!$as49 || $as49.scheme !== "https" || $as49.userInfo || $as49.path.replace(/^\/+|\/+$/g, "") !== "" || $as49.query !== "" || $as49.port !== "" || !$as16.test($as49.hostname)) {
    return "";
  }
  return "https://" + $as49.hostname;
}
function apiSite(site) {
  return $as3.includes(site.slice("https://".length));
}
function loadSiteState() {
  let $as50 = host.cacheGet("site-state");
  if ($as50 !== null) {
    return JSON.parse($as50);
  }
  let $as51 = {
    version: 1,
    site: "",
    pool: []
  };
  let $as52 = "";
  try {
    $as52 = host.loadState("sites");
  } catch ($as53) {
    $as52 = "";
  }
  if ($as52 !== "" && $as52.length <= 64 * 1024) {
    let $as54 = null;
    try {
      $as54 = JSON.parse($as52);
    } catch ($as55) {
      $as54 = null;
    }
    if (isRecord($as54) && $as54.version === 1) {
      $as51.site = siteUrl($as54.site);
      for (let $as56 of Array.isArray($as54.pool) ? $as54.pool : []) {
        let $as57 = siteUrl($as56);
        if ($as57 !== "" && !$as51.pool.includes($as57) && $as51.pool.length < 256) {
          $as51.pool.push($as57);
        }
      }
    }
  }
  host.cacheSet("site-state", JSON.stringify($as51), 0);
  return $as51;
}
function saveSiteState(state) {
  let $as58 = JSON.stringify(state);
  host.cacheSet("site-state", $as58, 0);
  host.saveState("sites", $as58);
}
function rememberSite(site) {
  let $as59 = loadSiteState();
  if ($as59.site !== site) {
    $as59.site = site;
    saveSiteState($as59);
  }
}
function knownSites() {
  let $as60 = [];
  for (let $as61 of [loadSiteState().site, $as0]) {
    let $as62 = $as61.trim().replace(/\/+$/, "");
    if ($as62 !== "" && !$as60.includes($as62)) {
      $as60.push($as62);
    }
  }
  return $as60;
}
function boxFetch(method, address, referer, payload) {
  let $as63 = {
    "User-Agent": $as4,
    "Accept-Language": "zh-CN,zh;q=0.9",
    Referer: referer
  };
  if (payload !== null) {
    $as63["Content-Type"] = "application/json";
    $as63.Accept = "application/json";
  }
  let $as64 = {
    method,
    url: address,
    headers: $as63,
    limit: $as10,
    timeoutMs: $as11,
    followRedirects: true,
    anyStatus: true
  };
  if (payload !== null) {
    $as64.body = payload;
  }
  let $as65 = host.fetch($as64);
  return {
    status: $as65.status,
    body: $as65.body
  };
}
function decodeBase64Any(value) {
  try {
    return host.base64Decode(value.replace(/-/g, "+").replace(/_/g, "/"));
  } catch ($as66) {
    return null;
  }
}
function parsePublishPage(body) {
  let $as67 = body.match($as13);
  let $as68 = body.match($as14);
  if (!$as67 || !$as68 || $as68[1] === "" || $as68[1].length > 64) {
    return [];
  }
  let $as69 = decodeBase64Any($as67[1]);
  if ($as69 === null || $as69.length === 0 || $as69.length > 1 << 20) {
    return [];
  }
  let $as70 = host.utf8Encode($as68[1]);
  let $as71 = new Uint8Array($as69.length);
  for (let $as74 = 0; $as74 < $as69.length; $as74++) {
    $as71[$as74] = $as69[$as74] ^ $as70[$as74 % $as70.length];
  }
  let $as72;
  try {
    $as72 = JSON.parse(host.utf8Decode($as71));
  } catch ($as75) {
    return [];
  }
  if ($as72 === null) {
    $as72 = [];
  }
  if (!Array.isArray($as72) || $as72.length > 256 || $as72.some(entry => typeof entry !== "string")) {
    return [];
  }
  let $as73 = [];
  for (let $as76 of $as72) {
    $as76 = $as76.trim().toLowerCase();
    let $as77 = "https://" + $as76;
    if ($as16.test($as76) && !$as73.includes($as77)) {
      $as73.push($as77);
    }
  }
  return $as73;
}
function discoverSites() {
  for (let $as78 of [$as1, $as2]) {
    let $as79;
    try {
      $as79 = boxFetch("GET", $as78 + "/", $as78 + "/", null);
    } catch ($as81) {
      continue;
    }
    if ($as79.status < 200 || $as79.status >= 300) {
      continue;
    }
    let $as80 = parsePublishPage($as79.body);
    if ($as80.length > 0) {
      return $as80;
    }
  }
  return [];
}
function discoveredSites() {
  return host.exclusive(() => {
    let $as82 = loadSiteState();
    if (host.cacheGet("pool-fresh") !== null) {
      return $as82.pool;
    }
    let $as83 = discoverSites().filter(apiSite);
    let $as84 = $as83.length > 0 && JSON.stringify($as83) !== JSON.stringify($as82.pool);
    if ($as83.length > 0) {
      $as82.pool = $as83;
      host.cacheSet("pool-fresh", "1", $as8);
    } else {
      host.cacheSet("pool-fresh", "1", $as9);
    }
    if ($as84) {
      saveSiteState($as82);
    }
    return $as82.pool;
  });
}
function parseEnvelope(body) {
  let $as85;
  try {
    $as85 = decodeJson(body);
  } catch ($as86) {
    return null;
  }
  return isRecord($as85) && $as85.code !== void 0 && $as85.code !== null ? $as85 : null;
}
function isCiphertext(value) {
  return value.length >= 64 && value.length % 2 === 0 && /^[0-9a-fA-F]+$/.test(value);
}
function unpad(data) {
  let $as87 = data.length > 0 ? data[data.length - 1] : 0;
  if (data.length === 0 || data.length % 16 !== 0 || $as87 === 0 || $as87 > 16) {
    return null;
  }
  for (let $as88 = data.length - $as87; $as88 < data.length; $as88++) {
    if (data[$as88] !== $as87) {
      return null;
    }
  }
  return data.subarray(0, data.length - $as87);
}
function decodeData(encoded) {
  let $as89 = new Error("\u7B14\u76D2\u63A5\u53E3\u6570\u636E\u89E3\u7801\u5931\u8D25");
  let $as90 = host.hexDecode(encoded);
  if ($as90.length < 32 || ($as90.length - 16) % 16 !== 0) {
    throw $as89;
  }
  let $as91 = unpad(host.aesCbcDecrypt($as5, $as90.subarray(0, 16), $as90.subarray(16)));
  if ($as91 === null) {
    throw $as89;
  }
  try {
    return decodeJson(host.utf8Decode($as91));
  } catch ($as92) {
    throw $as89;
  }
}
function envelopeData(envelope) {
  let $as93 = webInteger(envelope.code, 1e6);
  if (!$as93.valid || $as93.value !== 200) {
    let $as95 = truncate(cleanText(mapString(envelope, "msg")), 180) || "\u8BF7\u7A0D\u540E\u91CD\u8BD5";
    throw new Error("\u7B14\u76D2\u8BF7\u6C42\u672A\u5B8C\u6210\uFF1A" + $as95);
  }
  let $as94 = envelope.data;
  if (typeof $as94 === "string" && isCiphertext($as94)) {
    return decodeData($as94);
  }
  return $as94 === void 0 ? null : $as94;
}
function boxCall(route, query, payload) {
  let $as96 = "GET";
  let $as97 = "/api" + route;
  if (query !== null && Object.keys(query).length > 0) {
    $as97 += "?" + encodeQuery(query);
  }
  let $as98 = null;
  if (payload !== null) {
    $as96 = "POST";
    $as98 = JSON.stringify(payload);
  }
  let $as99 = /* @__PURE__ */new Set();
  let $as100 = null;
  let $as101 = sites => {
    for (let $as103 of sites) {
      if ($as99.has($as103)) {
        continue;
      }
      $as99.add($as103);
      let $as104;
      try {
        $as104 = boxFetch($as96, $as103 + $as97, $as103 + "/home", $as98);
      } catch ($as106) {
        $as100 = $as106;
        continue;
      }
      let $as105 = parseEnvelope($as104.body);
      if ($as105 === null) {
        $as100 = new Error("\u7B14\u76D2\u7EBF\u8DEF " + $as103.slice("https://".length) + " \u4E0D\u53EF\u7528\uFF08HTTP " + $as104.status + "\uFF09");
        continue;
      }
      return {
        envelope: $as105,
        site: $as103
      };
    }
    return null;
  };
  let $as102 = $as101(knownSites());
  if ($as102 === null) {
    $as102 = $as101(discoveredSites());
  }
  if ($as102 === null) {
    throw $as100 || new Error("\u7B14\u76D2\u7EBF\u8DEF\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
  }
  rememberSite($as102.site);
  return {
    value: envelopeData($as102.envelope),
    site: $as102.site
  };
}
function pad2(value) {
  return value < 10 ? "0" + value : String(value);
}
function onlineDate(value) {
  let $as107 = nativeText(value);
  let $as108 = /^[+-]?\d+$/.test($as107) ? parseInt($as107, 10) : NaN;
  if (!($as108 >= 946684800 && $as108 <= 4102444800)) {
    return "";
  }
  let $as109 = new Date($as108 * 1e3);
  return $as109.getFullYear() + "-" + pad2($as109.getMonth() + 1) + "-" + pad2($as109.getDate());
}
function tagsOf(row) {
  let $as110 = [];
  for (let $as111 of mapStringSlice(row, "vodClass")) {
    let $as112 = boxText($as111).trim();
    if ($as112 === "" || Array.from($as112).length > 48 || $as110.includes($as112)) {
      continue;
    }
    $as110.push($as112);
    if ($as110.length >= 32) {
      break;
    }
  }
  return $as110;
}
function dramaFromRow(row, site, fallbackCategory) {
  let $as113 = mapString(row, "vodId").trim();
  let $as114 = truncate(boxText(mapString(row, "vodName")), 512);
  if (!validId($as113) || $as114 === "") {
    return null;
  }
  let $as115 = coverAddress(isRecord(row) ? row.vodPic : void 0, site + "/");
  let $as116 = mapString(row, "heatValue");
  if ($as116 === "0") {
    $as116 = "";
  }
  let $as117 = tagsOf(row);
  let $as118 = {
    id: host.dramaId($as113),
    source: host.source,
    sourceId: $as113,
    title: $as114,
    name: $as114,
    cover: $as115,
    coverUrl: $as115,
    categoryName: $as117.length > 0 ? $as117[0] : fallbackCategory,
    channelName: $as12
  };
  if ($as117.length > 0) {
    $as118.tags = $as117;
  }
  if ($as116 !== "") {
    $as118.heat = $as116;
  }
  let $as119 = onlineDate(row.vodTime);
  if ($as119 !== "") {
    $as118.onlineDate = $as119;
  }
  return $as118;
}
function fetchCatalogPage(page, category, query) {
  if (page < 1 || page > 1e6 || byteLength(query) > 256 || !validCategory(category)) {
    throw new Error("\u7B14\u76D2\u76EE\u5F55\u67E5\u8BE2\u53C2\u6570\u65E0\u6548");
  }
  let $as120 = query.trim();
  let $as121 = "";
  if ($as120 === "") {
    $as121 = tagName(category);
    $as120 = $as121;
  }
  let $as122 = "/vod/latest";
  let $as123 = {
    page: String(page),
    limit: String($as7)
  };
  if ($as120 !== "") {
    $as122 = "/vod/search";
    $as123.keyword = $as120;
    $as123.sort = "latest";
  }
  let {
    value: $as124,
    site: $as125
  } = boxCall($as122, $as123, null);
  if (!isRecord($as124)) {
    throw new Error("\u7B14\u76D2\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
  }
  let $as126 = [];
  if ($as124.data !== void 0 && $as124.data !== null) {
    if (!Array.isArray($as124.data)) {
      throw new Error("\u7B14\u76D2\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
    }
    $as126 = $as124.data;
  }
  if ($as126.length > 500) {
    throw new Error("\u7B14\u76D2\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
  }
  let $as127 = webInteger($as124.totalPages, 1e6);
  let $as128 = $as127.valid ? page < $as127.value : $as126.length >= $as7;
  let $as129 = [];
  let $as130 = /* @__PURE__ */new Set();
  for (let $as131 of $as126) {
    let $as132 = dramaFromRow(isRecord($as131) ? $as131 : null, $as125, $as121);
    if ($as132 === null || $as130.has($as132.id)) {
      continue;
    }
    $as130.add($as132.id);
    $as129.push($as132);
  }
  return {
    items: $as129,
    hasMore: $as128
  };
}
function playValue(row) {
  for (let $as133 of ["vodPlaySource", "vodPlay"]) {
    let $as134 = row[$as133];
    if (isRecord($as134) && Object.keys($as134).length > 0) {
      return $as134;
    }
    if (Array.isArray($as134) && $as134.length > 0) {
      return $as134;
    }
    if (typeof $as134 === "string" && $as134.trim() !== "") {
      return $as134;
    }
  }
  return null;
}
function playEntries(value) {
  return Array.isArray(value) ? value.filter(isRecord) : [];
}
function playGroups(value) {
  if (isRecord(value)) {
    return Object.keys(value).sort().map(name => ({
      name,
      entries: playEntries(value[name])
    }));
  }
  if (Array.isArray(value)) {
    return [{
      name: "",
      entries: playEntries(value)
    }];
  }
  if (typeof value === "string" && value.trim() !== "") {
    return [{
      name: "",
      entries: [{
        url: value
      }]
    }];
  }
  return [];
}
function entryPlayable(entry) {
  return firstNonEmpty(mapString(entry, "url"), mapString(entry, "playUrl")) !== "";
}
function bestGroup(groups) {
  let $as135 = {
    name: "",
    entries: []
  };
  let $as136 = -1;
  for (let $as137 of groups) {
    let $as138 = $as137.entries.filter(entryPlayable).length;
    if ($as138 > $as136 || $as138 === $as136 && $as137.name === "beabox-app" && $as135.name !== "beabox-app") {
      $as135 = $as137;
      $as136 = $as138;
    }
  }
  return $as135;
}
function flag(value) {
  if (typeof value === "boolean") {
    return value;
  }
  if (typeof value === "string") {
    return value === "1" || value.toLowerCase() === "true";
  }
  return value === 1;
}
function chaptersOf(row, site, sourceId) {
  let $as139 = bestGroup(playGroups(playValue(row)));
  let $as140 = [];
  $as139.entries.forEach((entry, index) => {
    if (!entryPlayable(entry)) {
      return;
    }
    let $as141 = $as139.name + ":" + index;
    let $as142 = boxText(mapString(entry, "flag")).trim() || "\u7B2C " + ($as140.length + 1) + " \u96C6";
    $as140.push({
      id: host.chapterId(sourceId, $as141),
      source: host.source,
      title: truncate($as142, 128),
      currentEpisode: $as140.length + 1,
      videoUrl: "beabox-play://" + $as141,
      pageUrl: site + "/vods/" + encodeURIComponent(sourceId),
      referer: site + "/"
    });
  });
  return $as140;
}
function fetchDetailRow(sourceId) {
  return boxCall("/vod/detail/" + encodeURIComponent(sourceId), null, null);
}
module.exports = {
  validCategory,
  categories() {
    let {
      value: $as143
    } = boxCall("/configs", {
      platformType: "h5"
    }, null);
    if (!isRecord($as143)) {
      throw new Error("\u7B14\u76D2\u5206\u7C7B\u6570\u636E\u683C\u5F0F\u65E0\u6548");
    }
    let $as144 = [];
    let $as145 = /* @__PURE__ */new Set();
    for (let $as146 of mapString($as143, "home_tags").split(",")) {
      $as146 = $as146.trim();
      let $as147 = $as6 + $as146;
      if ($as146 === "" || Array.from($as146).length > 24 || $as145.has($as147) || !validCategory($as147)) {
        continue;
      }
      $as145.add($as147);
      $as144.push({
        id: $as147,
        name: $as146
      });
      if ($as144.length >= 64) {
        break;
      }
    }
    if ($as144.length === 0) {
      throw new Error("\u7B14\u76D2\u6682\u672A\u8FD4\u56DE\u5185\u5BB9\u5206\u7C7B");
    }
    return $as144;
  },
  catalogPage(page, category) {
    return fetchCatalogPage(page, category, "");
  },
  search(page, query) {
    return fetchCatalogPage(page, "", query);
  },
  detail(sourceId) {
    if (!validId(sourceId)) {
      throw new Error("\u7B14\u76D2\u89C6\u9891 ID \u65E0\u6548");
    }
    let {
      value: $as148,
      site: $as149
    } = fetchDetailRow(sourceId);
    if (!isRecord($as148) || mapString($as148, "vodId").trim() !== sourceId) {
      throw new Error("\u7B14\u76D2\u8BE6\u60C5\u4E0E\u8BF7\u6C42\u89C6\u9891\u4E0D\u7B26");
    }
    let $as150 = dramaFromRow($as148, $as149, "");
    if ($as150 === null) {
      throw new Error("\u7B14\u76D2\u89C6\u9891\u8D44\u6599\u4E0D\u5B8C\u6574");
    }
    let $as151 = chaptersOf($as148, $as149, sourceId);
    if ($as151.length === 0) {
      throw new Error("\u7B14\u76D2\u8BE5\u89C6\u9891\u6682\u65E0\u53EF\u64AD\u653E\u7EBF\u8DEF");
    }
    $as150.episodeCount = $as151.length;
    $as150.totalEpisode = $as151.length;
    return {
      drama: $as150,
      chapters: $as151
    };
  },
  resolveMedia(task) {
    let $as152 = "\u7B14\u76D2\u64AD\u653E\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5";
    let $as153 = task.dramaId.trim();
    let $as154 = $as153.indexOf(":");
    let $as155 = $as154 < 0 ? "" : $as153.slice($as154 + 1).trim();
    let $as156 = host.chapterId($as155, "");
    if ($as154 < 0 || $as153.slice(0, $as154).trim().toLowerCase() !== host.source || !validId($as155) || !task.chapter.id.startsWith($as156)) {
      throw new Error($as152);
    }
    let $as157 = task.chapter.id.slice($as156.length);
    let $as158 = $as157.lastIndexOf(":");
    if ($as158 < 0) {
      throw new Error($as152);
    }
    let $as159 = $as157.slice(0, $as158);
    let $as160 = parseInteger($as157.slice($as158 + 1));
    if (!($as160 >= 0)) {
      throw new Error($as152);
    }
    let {
      value: $as161,
      site: $as162
    } = fetchDetailRow($as155);
    if (!isRecord($as161)) {
      throw new Error("\u7B14\u76D2\u8BE6\u60C5\u683C\u5F0F\u65E0\u6548");
    }
    let $as163 = playGroups(playValue($as161)).find(item => item.name === $as159 && $as160 < item.entries.length);
    if (!$as163) {
      throw new Error("\u7B14\u76D2\u5206\u96C6\u5DF2\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as164 = $as163.entries[$as160];
    let $as165 = firstNonEmpty(mapString($as164, "url"), mapString($as164, "playUrl"));
    if (flag($as164.needParse) || flag($as161.playNeedParse)) {
      let $as167 = boxCall("/vod/parse-url", null, {
        playUrl: mapString($as164, "playUrl").trim(),
        playerFrom: mapString($as164, "from").trim()
      }).value;
      $as165 = mapString(isRecord($as167) ? $as167 : null, "url");
    }
    let $as166 = $as165.indexOf("#");
    if ($as166 >= 0) {
      $as165 = $as165.slice(0, $as166);
    }
    if (!httpAddress($as165)) {
      throw new Error("\u7B14\u76D2\u672A\u8FD4\u56DE\u6709\u6548\u64AD\u653E\u5730\u5740\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5\u540E\u91CD\u8BD5");
    }
    return host.prepareWebMedia({
      url: $as165,
      referer: $as162 + "/"
    }, $as12);
  }
};
