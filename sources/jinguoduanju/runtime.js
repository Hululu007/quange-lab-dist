let $as0 = "https://jinguoduanju.app";
let $as1 = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
let $as2 = "home";
let $as3 = "heat";
let $as4 = 24;
let $as5 = "\u7981\u679C\u77ED\u5267";
let $as6 = "access-token";
let $as7 = "device-id";
let $as8 = "api-base";
let $as9 = 10 * 60 * 1e3;
let $as10 = /^[1-9][0-9]{0,17}$/;
function truncate(text, limit) {
  let $as11 = text.trim();
  let $as12 = Array.from($as11);
  return $as12.length <= limit ? $as11 : $as12.slice(0, limit).join("") + "...";
}
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function present(value) {
  return value !== void 0 && value !== null;
}
function byteLength(text) {
  return host.utf8Encode(text).length;
}
function firstNonEmpty(...values) {
  for (let $as13 of values) {
    if (typeof $as13 === "string" && $as13.trim() !== "") {
      return $as13.trim();
    }
  }
  return "";
}
function mapString(row, ...keys) {
  if (!isRecord(row)) {
    return "";
  }
  for (let $as14 of keys) {
    let $as15 = row[$as14];
    if (typeof $as15 === "string") {
      let $as16 = $as15.trim();
      if ($as16 !== "") {
        return $as16;
      }
    } else if (typeof $as15 === "boolean" || typeof $as15 === "number") {
      return String($as15);
    }
  }
  return "";
}
function nativeText(value) {
  if (typeof value === "string") {
    return value.trim();
  }
  if (typeof value === "number") {
    return String(value);
  }
  if (Array.isArray(value)) {
    for (let $as17 of value) {
      let $as18 = nativeText($as17);
      if ($as18 !== "") {
        return $as18;
      }
    }
  } else if (isRecord(value)) {
    for (let $as19 of ["url", "src", "cover", "image", "pic"]) {
      let $as20 = nativeText(value[$as19]);
      if ($as20 !== "") {
        return $as20;
      }
    }
  }
  return "";
}
function webInteger(value, maximum) {
  let $as21 = nativeText(value);
  let $as22 = /^[+-]?\d+$/.test($as21) ? parseInt($as21, 10) : 0;
  return {
    value: $as22,
    valid: /^[+-]?\d+$/.test($as21) && $as22 >= 0 && $as22 <= maximum
  };
}
function pad2(value) {
  return value < 10 ? "0" + value : String(value);
}
function normalizeDate(text) {
  let $as23 = String(text).trim().match(/\d{4}-\d{1,2}-\d{1,2}/g) || [];
  for (let $as24 of $as23) {
    let [$as25, $as26, $as27] = $as24.split("-").map(part => parseInt(part, 10));
    if ($as25 >= 2e3 && $as25 <= 2100 && $as26 >= 1 && $as26 <= 12 && $as27 >= 1 && $as27 <= 31) {
      return $as25 + "-" + pad2($as26) + "-" + pad2($as27);
    }
  }
  return "";
}
function validDate(date) {
  let [$as28, $as29, $as30] = date.split("-").map(part => parseInt(part, 10));
  let $as31 = new Date(Date.UTC($as28, $as29 - 1, $as30));
  return $as31.getUTCFullYear() === $as28 && $as31.getUTCMonth() === $as29 - 1 && $as31.getUTCDate() === $as30;
}
function releaseDate(value) {
  value = String(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) {
    let $as33 = Date.parse(value.replace(/(\.\d{3})\d+/, "$1"));
    if (!isNaN($as33)) {
      let $as34 = new Date($as33 + 8 * 3600 * 1e3);
      value = $as34.getUTCFullYear() + "-" + pad2($as34.getUTCMonth() + 1) + "-" + pad2($as34.getUTCDate());
    }
  }
  let $as32 = normalizeDate(value);
  return $as32 !== "" && validDate($as32) ? $as32 : "";
}
function parseAddress(raw) {
  try {
    return host.parseUrl(raw);
  } catch ($as35) {
    return null;
  }
}
function httpAddress(raw) {
  let $as36 = parseAddress(String(raw).trim());
  return $as36 !== null && ($as36.scheme === "http" || $as36.scheme === "https") && $as36.hostname !== "" && !$as36.userInfo;
}
function htmlUnescape(text) {
  let $as37 = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: "\xA0"
  };
  return text.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (entity, body) => {
    if (body[0] === "#") {
      let $as38 = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return $as38 > 0 && $as38 <= 1114111 ? String.fromCodePoint($as38) : entity;
    }
    return Reflect.apply(Object.prototype.hasOwnProperty, $as37, [body]) ? $as37[body] : entity;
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
  let $as39 = parseAddress(ref);
  if (!$as39) {
    return ref;
  }
  let $as40 = $as39.href;
  if ($as39.scheme === "") {
    try {
      $as40 = host.resolveUrl(base, ref);
    } catch ($as41) {
      return ref;
    }
  }
  return $as40.replace(/^http:/, "https:");
}
function goUnquote(text) {
  if (text.includes("\n")) {
    return null;
  }
  let $as42 = {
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
  let $as43 = [];
  let $as44 = value => {
    for (let $as45 of host.utf8Encode(value)) {
      $as43.push($as45);
    }
  };
  for (let $as46 = 0; $as46 < text.length; $as46++) {
    let $as47 = text[$as46];
    if ($as47 === '"') {
      return null;
    }
    if ($as47 !== "\\") {
      $as44($as47);
      continue;
    }
    let $as48 = text[++$as46];
    if ($as48 === void 0) {
      return null;
    }
    if (Reflect.apply(Object.prototype.hasOwnProperty, $as42, [$as48])) {
      $as43.push($as42[$as48]);
    } else if ($as48 === "x") {
      let $as49 = text.slice($as46 + 1, $as46 + 3);
      if (!/^[0-9a-fA-F]{2}$/.test($as49)) {
        return null;
      }
      $as43.push(parseInt($as49, 16));
      $as46 += 2;
    } else if ($as48 === "u" || $as48 === "U") {
      let $as50 = $as48 === "u" ? 4 : 8;
      let $as51 = text.slice($as46 + 1, $as46 + 1 + $as50);
      let $as52 = /^[0-9a-fA-F]+$/.test($as51) && $as51.length === $as50 ? parseInt($as51, 16) : -1;
      if ($as52 < 0 || $as52 > 1114111 || $as52 >= 55296 && $as52 <= 57343) {
        return null;
      }
      $as44(String.fromCodePoint($as52));
      $as46 += $as50;
    } else if ($as48 >= "0" && $as48 <= "7") {
      let $as53 = text.slice($as46, $as46 + 3);
      if (!/^[0-7]{3}$/.test($as53) || parseInt($as53, 8) > 255) {
        return null;
      }
      $as43.push(parseInt($as53, 8));
      $as46 += 2;
    } else {
      return null;
    }
  }
  return host.utf8Decode($as43);
}
function normalizeMediaUrl(pageUrl, raw) {
  raw = htmlUnescape(String(raw || "")).trim().replace(/^[ \t\r\n"']+|[ \t\r\n"']+$/g, "");
  if (raw === "") {
    return "";
  }
  let $as54 = goUnquote(raw.replace(/"/g, '\\"'));
  if ($as54 !== null) {
    raw = $as54;
  }
  raw = raw.replace(/\\\//g, "/");
  let $as55 = resolveUrl(pageUrl, raw);
  let $as56 = $as55.toLowerCase();
  return $as56.includes(".m3u8") || $as56.includes(".mp4") ? $as55 : "";
}
function coverAddress(value, pageUrl) {
  if (Array.isArray(value)) {
    for (let $as57 of value) {
      let $as58 = coverAddress($as57, pageUrl);
      if ($as58 !== "") {
        return $as58;
      }
    }
  } else if (isRecord(value)) {
    for (let $as59 of ["url", "contentUrl", "thumbnailUrl"]) {
      let $as60 = coverAddress(value[$as59], pageUrl);
      if ($as60 !== "") {
        return $as60;
      }
    }
  } else if (typeof value === "string" && value.trim() !== "") {
    let $as61;
    try {
      $as61 = host.resolveUrl(pageUrl, value.trim());
    } catch ($as62) {
      return "";
    }
    if (httpAddress($as61)) {
      return $as61;
    }
  }
  return "";
}
function pathEscape(text) {
  let $as63 = {
    "%24": "$",
    "%26": "&",
    "%2B": "+",
    "%2C": ",",
    "%3A": ":",
    "%3B": ";",
    "%3D": "=",
    "%40": "@"
  };
  return encodeURIComponent(text).replace(/[!'()*]/g, character => "%" + character.charCodeAt(0).toString(16).toUpperCase()).replace(/%(?:24|26|2B|2C|3A|3B|3D|40)/g, escaped => $as63[escaped]);
}
function queryEscape(text) {
  return encodeURIComponent(text).replace(/[!'()*]/g, character => "%" + character.charCodeAt(0).toString(16).toUpperCase()).replace(/%20/g, "+");
}
function encodeQuery(params) {
  return Object.keys(params).sort().map(key => queryEscape(key) + "=" + queryEscape(String(params[key]))).join("&");
}
function splitCategory(category) {
  let $as64 = category.indexOf(":");
  return $as64 < 0 ? null : {
    kind: category.slice(0, $as64),
    id: category.slice($as64 + 1)
  };
}
function validCategory(category) {
  if (category === "" || category === $as2 || category === $as3) {
    return true;
  }
  let $as65 = splitCategory(category);
  return $as65 !== null && ($as65.kind === "nav" || $as65.kind === "tag") && $as10.test($as65.id);
}
function active(row, key) {
  let $as66 = isRecord(row) ? row[key] : void 0;
  return !present($as66) || $as66 === true;
}
function failure(text, flags) {
  return Object.assign(new Error(text), flags);
}
function authExpired() {
  return failure("\u7981\u679C\u77ED\u5267\u8BBF\u95EE\u6388\u6743\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u8BD5", {
    authExpired: true
  });
}
function newDeviceId() {
  let $as67 = host.randomBytes(16);
  $as67[6] = $as67[6] & 15 | 64;
  $as67[8] = $as67[8] & 63 | 128;
  let $as68 = host.hexEncode($as67);
  return $as68.slice(0, 8) + "-" + $as68.slice(8, 12) + "-" + $as68.slice(12, 16) + "-" + $as68.slice(16, 20) + "-" + $as68.slice(20);
}
function apiOrigin(base) {
  let $as69 = parseAddress(base);
  return $as69 && $as69.scheme !== "" && $as69.host !== "" ? $as69.scheme + "://" + $as69.host : "";
}
function pinnedBase() {
  return host.cacheGet($as8) || "";
}
function siteUrl() {
  let $as70 = pinnedBase();
  return $as70 !== "" ? apiOrigin($as70) || $as0 : $as0;
}
function candidates() {
  let $as71 = [];
  for (let $as72 of [pinnedBase(), $as0 + "/api/v1", "https://jgdj.app/api/v1", "https://play.jinguoduanju.app/api/v1"]) {
    if ($as72 !== "" && !$as71.includes($as72)) {
      $as71.push($as72);
    }
  }
  return $as71;
}
function errorMessage(body) {
  let $as73;
  try {
    $as73 = JSON.parse(body);
  } catch ($as75) {
    return "";
  }
  let $as74 = mapString($as73, "message", "msg", "tip");
  if ($as74 === "" || Array.from($as74).length > 180 || /[\r\n]/.test($as74)) {
    return "";
  }
  return $as74;
}
function requestBase(base, method, route, query, body, token, retryAuth, limit) {
  let $as76 = base.replace(/\/+$/, "") + route;
  if (query && Object.keys(query).length > 0) {
    $as76 += "?" + encodeQuery(query);
  }
  let $as77 = apiOrigin(base);
  let $as78 = {
    "User-Agent": $as1,
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Referer: $as77 + "/",
    Origin: $as77
  };
  if (body !== "") {
    $as78["Content-Type"] = "application/json";
  }
  if (token !== "") {
    $as78.Authorization = "Bearer " + token;
  }
  let $as79;
  try {
    $as79 = host.fetch({
      method,
      url: $as76,
      headers: $as78,
      body,
      limit,
      timeoutMs: 15e3
    });
  } catch ($as80) {
    let $as81 = $as80.status || 0;
    if (retryAuth && token !== "" && $as81 === 401 && !$as80.blocked) {
      throw authExpired();
    }
    if ($as81 === 0) {
      throw $as80;
    }
    let $as82 = errorMessage($as80.body || "");
    throw failure($as82 !== "" && !$as80.blocked ? "\u7981\u679C\u77ED\u5267\u63A5\u53E3\u8FD4\u56DE\u5931\u8D25\uFF1A" + $as82 : $as80.message, {
      statusError: true
    });
  }
  try {
    return JSON.parse(host.preserveIntegers($as79.body));
  } catch ($as83) {
    throw new Error("\u7981\u679C\u77ED\u5267\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u65E0\u6548");
  }
}
function request(method, route, query, body, token, retryAuth, limit) {
  let $as84 = null;
  for (let $as85 of candidates()) {
    try {
      let $as86 = requestBase($as85, method, route, query, body, token, retryAuth, limit);
      host.cacheSet($as8, $as85, 0);
      return $as86;
    } catch ($as87) {
      if ($as87.authExpired || $as87.statusError) {
        throw $as87;
      }
      $as84 = $as87;
    }
  }
  throw $as84 || new Error("\u7981\u679C\u77ED\u5267\u7EBF\u8DEF\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
}
function validToken(token) {
  return token !== "" && byteLength(token) <= 8192 && !/[\u0000-\u0020\u007f-\uffff]/.test(token);
}
function accessToken() {
  let $as88 = host.cacheGet($as6);
  if ($as88 !== null) {
    return $as88;
  }
  return host.exclusive(() => {
    let $as89 = host.cacheGet($as6);
    if ($as89 !== null) {
      return $as89;
    }
    let $as90 = host.cacheGet($as7);
    if ($as90 === null) {
      $as90 = newDeviceId();
      host.cacheSet($as7, $as90, 0);
    }
    let $as91 = JSON.stringify({
      attributionToken: "",
      channelCode: "",
      deviceId: "h5:" + $as90
    });
    let $as92 = mapString(request("POST", "/auth/device", null, $as91, "", false, 64 << 10), "token");
    if (!validToken($as92)) {
      throw new Error("\u7981\u679C\u77ED\u5267\u672A\u8FD4\u56DE\u6709\u6548\u7684\u8BBF\u95EE\u6388\u6743");
    }
    host.cacheSet($as6, $as92, 0);
    return $as92;
  });
}
function apiGet(route, query, limit) {
  for (let $as93 = 0; $as93 < 2; $as93++) {
    let $as94 = accessToken();
    try {
      return request("GET", route, query, "", $as94, $as93 === 0, limit);
    } catch ($as95) {
      if ($as93 === 0 && $as95.authExpired) {
        if (host.cacheGet($as6) === $as94) {
          host.cacheSet($as6, null, 0);
        }
        continue;
      }
      throw $as95;
    }
  }
  throw authExpired();
}
function firstPresent(row, ...keys) {
  for (let $as96 of keys) {
    let $as97 = row[$as96];
    if (present($as97) && nativeText($as97) !== "") {
      return $as97;
    }
  }
  return null;
}
function dramaFromRow(row, site, sourceId) {
  row = isRecord(row) ? row : {};
  let $as98 = mapString(row, "id");
  let $as99 = mapString(row, "title").trim();
  if (!$as10.test($as98) || $as99 === "") {
    throw new Error("\u7981\u679C\u77ED\u5267\u5267\u96C6\u8D44\u6599\u4E0D\u5B8C\u6574");
  }
  if (sourceId !== "" && sourceId !== $as98) {
    throw new Error("\u7981\u679C\u77ED\u5267\u8BE6\u60C5\u4E0E\u8BF7\u6C42\u5267\u96C6\u4E0D\u7B26");
  }
  let $as100 = webInteger(row.episodeCount, 1e5).value;
  let $as101 = [];
  if (Array.isArray(row.tags)) {
    for (let $as107 of row.tags) {
      let $as108 = nativeText($as107).trim();
      if ($as108 === "" || Array.from($as108).length > 24 || $as101.includes($as108) || $as101.length >= 32) {
        continue;
      }
      $as101.push($as108);
    }
  }
  let $as102 = truncate(firstNonEmpty(mapString(row, "description"), mapString(row, "subtitle")), 12e3);
  let $as103 = coverAddress(firstPresent(row, "coverUrl", "cover"), site + "/");
  let $as104 = {
    id: host.dramaId($as98),
    source: host.source,
    sourceId: $as98,
    title: truncate($as99, 512),
    name: truncate($as99, 512),
    desc: $as102,
    intro: $as102,
    cover: $as103,
    coverUrl: $as103,
    episodeCount: $as100,
    totalEpisode: $as100,
    categoryName: $as101.length > 0 ? $as101[0] : "\u77ED\u5267",
    channelName: $as5,
    tags: $as101,
    onlineDate: releaseDate(mapString(row, "publishedAt"))
  };
  let $as105 = webInteger(row.heat, 1e9);
  if ($as105.valid && $as105.value > 0) {
    $as104.heat = String($as105.value);
  }
  let $as106 = mapString(row, "filmType").toUpperCase();
  if ($as106 === "FREE") {
    $as104.vip = false;
  } else if ($as106 !== "") {
    $as104.vip = true;
  }
  return $as104;
}
function dramaRows(value) {
  if (Array.isArray(value)) {
    if (value.length > 2e4) {
      throw new Error("\u7981\u679C\u77ED\u5267\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
    }
    return value;
  }
  if (isRecord(value)) {
    for (let $as109 of ["dramas", "list", "items", "records"]) {
      if (Array.isArray(value[$as109])) {
        if (value[$as109].length > 2e4) {
          throw new Error("\u7981\u679C\u77ED\u5267\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
        }
        return value[$as109];
      }
    }
  }
  throw new Error("\u7981\u679C\u77ED\u5267\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
}
function catalogQuery(category, query) {
  query = query.trim();
  if (!validCategory(category) || byteLength(query) > 256) {
    throw new Error("\u7981\u679C\u77ED\u5267\u76EE\u5F55\u67E5\u8BE2\u53C2\u6570\u65E0\u6548");
  }
  let $as110 = {
    sort: "latest"
  };
  if (query !== "") {
    $as110.q = query;
    return $as110;
  }
  if (category === $as2) {
    $as110.displayArea = "HOME_FEED";
  } else if (category === $as3) {
    $as110.sort = "heat";
  } else {
    let $as111 = splitCategory(category);
    if ($as111 && $as111.kind === "nav") {
      $as110.navigationId = $as111.id;
    } else if ($as111 && $as111.kind === "tag") {
      $as110.tags = $as111.id;
    }
  }
  return $as110;
}
function fetchDramas(category, query) {
  let $as112 = catalogQuery(category, query);
  let $as113 = dramaRows(apiGet("/dramas", $as112, 8 << 20));
  let $as114 = siteUrl();
  let $as115 = [];
  let $as116 = /* @__PURE__ */new Set();
  for (let $as117 of $as113) {
    let $as118;
    try {
      $as118 = dramaFromRow($as117, $as114, "");
    } catch ($as119) {
      continue;
    }
    if ($as116.has($as118.id)) {
      continue;
    }
    $as116.add($as118.id);
    $as115.push($as118);
  }
  return $as115;
}
function fetchCatalogPage(page, category, query) {
  let $as120 = "listing:" + category + "\0" + query.trim();
  let $as121 = host.cacheGet($as120);
  let $as122 = $as121 === null ? null : JSON.parse($as121);
  if (page === 1 || $as122 === null) {
    $as122 = fetchDramas(category, query);
    try {
      host.cacheSet($as120, JSON.stringify($as122), $as9);
    } catch ($as125) {
      host.cacheSet($as120, null, 0);
    }
  }
  if (page < 1 || page > 1e6) {
    throw new Error("\u7981\u679C\u77ED\u5267\u76EE\u5F55\u9875\u7801\u65E0\u6548");
  }
  let $as123 = (page - 1) * $as4;
  if ($as123 >= $as122.length) {
    return {
      items: [],
      hasMore: false
    };
  }
  let $as124 = Math.min($as123 + $as4, $as122.length);
  return {
    items: $as122.slice($as123, $as124),
    hasMore: $as124 < $as122.length
  };
}
function chaptersOf(site, sourceId, rows) {
  if (rows.length > 1e4) {
    throw new Error("\u7981\u679C\u77ED\u5267\u5206\u96C6\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
  }
  let $as126 = [];
  let $as127 = /* @__PURE__ */new Set();
  let $as128 = /* @__PURE__ */new Set();
  for (let $as129 of rows) {
    let $as130 = isRecord($as129) ? $as129 : {};
    let $as131 = mapString($as130, "id");
    let $as132 = webInteger($as130.number, 1e5);
    if (!$as10.test($as131) || !$as132.valid || $as132.value < 1 || $as127.has($as131) || $as128.has($as132.value)) {
      throw new Error("\u7981\u679C\u77ED\u5267\u5206\u96C6\u7F16\u53F7\u65E0\u6548\u6216\u91CD\u590D\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    $as127.add($as131);
    $as128.add($as132.value);
    let $as133 = {
      id: host.chapterId(sourceId, $as131),
      source: host.source,
      title: truncate(firstNonEmpty(mapString($as130, "title"), "\u7B2C" + $as132.value + "\u96C6"), 256),
      currentEpisode: $as132.value,
      videoUrl: "jinguoduanju-play://" + $as131,
      referer: site + "/"
    };
    if ($as130.locked === true) {
      $as133.vip = true;
    }
    $as126.push($as133);
  }
  return $as126;
}
module.exports = {
  validCategory,
  categories() {
    let $as134 = apiGet("/top-navigation", null, 1 << 20);
    let $as135 = null;
    let $as136 = false;
    try {
      $as135 = apiGet("/filter-config", null, 1 << 20);
    } catch ($as141) {
      $as136 = true;
    }
    if (!Array.isArray($as134) || $as134.length > 200) {
      throw new Error("\u7981\u679C\u77ED\u5267\u5206\u7C7B\u6570\u636E\u683C\u5F0F\u65E0\u6548");
    }
    let $as137 = [{
      id: $as2,
      name: "\u63A8\u8350"
    }, {
      id: $as3,
      name: "\u70ED\u5EA6"
    }];
    let $as138 = /* @__PURE__ */new Set([$as2, $as3]);
    let $as139 = /* @__PURE__ */new Set(["\u63A8\u8350", "\u70ED\u5EA6", "\u5168\u90E8"]);
    let $as140 = (id, name) => {
      name = name.trim();
      if ($as137.length >= 64 || !validCategory(id) || name === "" || Array.from(name).length > 24 || $as138.has(id) || $as139.has(name)) {
        return;
      }
      $as138.add(id);
      $as139.add(name);
      $as137.push({
        id,
        name
      });
    };
    for (let $as142 of $as134) {
      if (!active($as142, "active") || !active($as142, "valid") || mapString($as142, "targetType").toUpperCase() === "SYSTEM") {
        continue;
      }
      let $as143 = mapString($as142, "id");
      if ($as10.test($as143)) {
        $as140("nav:" + $as143, mapString($as142, "frontendName"));
      }
    }
    if (!$as136) {
      let $as144 = Array.isArray($as135) ? $as135 : [];
      if ($as144.length > 80) {
        throw new Error("\u7981\u679C\u77ED\u5267\u5206\u7C7B\u6570\u636E\u683C\u5F0F\u65E0\u6548");
      }
      for (let $as145 of $as144) {
        if (!active($as145, "active") || !active($as145, "frontendVisible")) {
          continue;
        }
        let $as146 = isRecord($as145) && Array.isArray($as145.tags) ? $as145.tags : [];
        if ($as146.length > 300) {
          throw new Error("\u7981\u679C\u77ED\u5267\u5206\u7C7B\u6761\u76EE\u8FC7\u591A");
        }
        for (let $as147 of $as146) {
          if (!active($as147, "active") || !active($as147, "frontendVisible")) {
            continue;
          }
          let $as148 = mapString($as147, "id");
          if ($as10.test($as148)) {
            $as140("tag:" + $as148, mapString($as147, "name"));
          }
        }
      }
    }
    return $as137;
  },
  catalogPage(page, category) {
    return fetchCatalogPage(page, category, "");
  },
  search(page, query) {
    return fetchCatalogPage(page, "", query);
  },
  detail(sourceId) {
    if (!$as10.test(sourceId)) {
      throw new Error("\u7981\u679C\u77ED\u5267\u5267\u96C6 ID \u65E0\u6548");
    }
    let $as149 = apiGet("/dramas/" + pathEscape(sourceId), null, 4 << 20);
    let $as150 = isRecord($as149) ? $as149 : null;
    let $as151 = $as150 !== null && isRecord($as150.drama) ? $as150.drama : $as150;
    let $as152 = mapString($as150, "description");
    if ($as152 !== "" && mapString($as151, "description") === "") {
      $as151.description = $as152;
    }
    let $as153 = siteUrl();
    let $as154 = dramaFromRow($as151, $as153, sourceId);
    if (!Array.isArray($as150.episodes)) {
      throw new Error("\u7981\u679C\u77ED\u5267\u5206\u96C6\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
    }
    let $as155 = chaptersOf($as153, sourceId, $as150.episodes);
    let $as156 = $as155.length;
    if ($as156 > 0) {
      let $as157 = webInteger($as154.episodeCount, 1e5);
      if (!$as157.valid || $as156 > $as157.value) {
        $as154.episodeCount = $as156;
        $as154.totalEpisode = $as156;
      }
    }
    return {
      drama: $as154,
      chapters: $as155
    };
  },
  resolveMedia(task) {
    let $as158 = host.source + ":";
    let $as159 = task.dramaId.startsWith($as158) ? task.dramaId.slice($as158.length).trim() : "";
    let $as160 = host.chapterId($as159, "");
    if (!$as10.test($as159) || !task.chapter.id.startsWith($as160)) {
      throw new Error("\u7981\u679C\u77ED\u5267\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as161 = task.chapter.id.slice($as160.length);
    if (!$as10.test($as161)) {
      throw new Error("\u7981\u679C\u77ED\u5267\u64AD\u653E\u5206\u96C6 ID \u65E0\u6548");
    }
    let $as162 = apiGet("/episodes/" + pathEscape($as161) + "/play", null, 256 << 10);
    let $as163 = mapString($as162, "episodeId");
    if ($as163 !== "" && $as163 !== $as161) {
      throw new Error("\u7981\u679C\u77ED\u5267\u8FD4\u56DE\u7684\u64AD\u653E\u5730\u5740\u4E0E\u8BF7\u6C42\u5206\u96C6\u4E0D\u7B26");
    }
    if (isRecord($as162) && isRecord($as162.allowance) && $as162.allowance.allowed === false) {
      throw new Error("\u7981\u679C\u77ED\u5267\u8BE5\u96C6\u9700\u8981\u4F1A\u5458\u6216\u89E3\u9501\u540E\u624D\u80FD\u64AD\u653E");
    }
    let $as164 = siteUrl() + "/";
    let $as165 = normalizeMediaUrl($as164, mapString($as162, "videoUrl"));
    if (!httpAddress($as165)) {
      throw new Error("\u7981\u679C\u77ED\u5267\u672A\u63D0\u4F9B\u8BE5\u96C6\u64AD\u653E\u5730\u5740\uFF0C\u8BF7\u786E\u8BA4\u662F\u5426\u9700\u8981\u4F1A\u5458\u6216\u89E3\u9501");
    }
    return host.prepareWebMedia({
      url: $as165,
      referer: $as164
    }, $as5);
  }
};
