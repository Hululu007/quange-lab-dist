let $as0 = "https://huangju.net";
let $as1 = "https://hanjuapi.skydeadpeng.online";
let $as2 = "https://video.huangju.net/";
let $as3 = "https://hanjucdn.skydeadpeng.online/";
let $as4 = value => typeof value === "string" && value.startsWith($as2) ? $as3 + value.slice($as2.length) : value;
let $as5 = "Mozilla/5.0 (Linux; Android 11; Pixel 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/90.0.4430.91 Mobile Safari/537.36";
let $as6 = "@new";
let $as7 = "\u5267\u679C";
let $as8 = "guest-token";
let $as9 = "guest-device";
let $as10 = ["CloudFront-Policy", "CloudFront-Signature", "CloudFront-Key-Pair-Id"];
let $as11 = /(?:^|[,;\t\n\f\r ])CloudFront-(Policy|Signature|Key-Pair-Id)[\t\n\f\r ]*=[\t\n\f\r ]*([^;,\t\n\f\r "']+)/g;
function truncate(text, limit) {
  let $as13 = text.trim();
  let $as14 = Array.from($as13);
  return $as14.length <= limit ? $as13 : $as14.slice(0, limit).join("") + "...";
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
function mapString(row, ...keys) {
  if (!isRecord(row)) {
    return "";
  }
  for (let $as15 of keys) {
    let $as16 = row[$as15];
    if (typeof $as16 === "string") {
      let $as17 = $as16.trim();
      if ($as17 !== "") {
        return $as17;
      }
    } else if (typeof $as16 === "boolean" || typeof $as16 === "number") {
      return String($as16);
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
    for (let $as18 of value) {
      let $as19 = nativeText($as18);
      if ($as19 !== "") {
        return $as19;
      }
    }
  } else if (isRecord(value)) {
    for (let $as20 of ["url", "src", "cover", "image", "pic"]) {
      let $as21 = nativeText(value[$as20]);
      if ($as21 !== "") {
        return $as21;
      }
    }
  }
  return "";
}
function integer(value, maximum) {
  let $as22 = nativeText(value);
  if (!/^[+-]?\d+$/.test($as22)) {
    return null;
  }
  let $as23 = parseInt($as22, 10);
  return $as23 >= 0 && $as23 <= maximum ? $as23 : null;
}
function parseAddress(raw) {
  try {
    return host.parseUrl(raw);
  } catch ($as24) {
    return null;
  }
}
function httpAddress(raw) {
  let $as25 = parseAddress(String(raw).trim());
  return $as25 !== null && ($as25.scheme === "http" || $as25.scheme === "https") && $as25.hostname !== "" && !$as25.userInfo;
}
function coverAddress(value, pageUrl) {
  if (Array.isArray(value)) {
    for (let $as26 of value) {
      let $as27 = coverAddress($as26, pageUrl);
      if ($as27 !== "") {
        return $as27;
      }
    }
  } else if (isRecord(value)) {
    for (let $as28 of ["url", "contentUrl", "thumbnailUrl"]) {
      let $as29 = coverAddress(value[$as28], pageUrl);
      if ($as29 !== "") {
        return $as29;
      }
    }
  } else if (typeof value === "string" && value.trim() !== "") {
    let $as30;
    try {
      $as30 = host.resolveUrl(pageUrl, value.trim());
    } catch ($as31) {
      return "";
    }
    if (httpAddress($as30)) {
      return $as30;
    }
  }
  return "";
}
function origin(parsed) {
  let $as32 = parsed.scheme.toLowerCase();
  let $as33 = parsed.host.toLowerCase();
  if ($as32 === "https" && parsed.port === "443" || $as32 === "http" && parsed.port === "80") {
    $as33 = $as33.slice(0, $as33.length - parsed.port.length - 1);
  }
  return $as32 + "://" + $as33;
}
function pathEscape(text) {
  let $as34 = {
    "%24": "$",
    "%26": "&",
    "%2B": "+",
    "%2C": ",",
    "%3A": ":",
    "%3B": ";",
    "%3D": "=",
    "%40": "@"
  };
  return encodeURIComponent(text).replace(/[!'()*]/g, character => "%" + character.charCodeAt(0).toString(16).toUpperCase()).replace(/%(?:24|26|2B|2C|3A|3B|3D|40)/g, escaped => $as34[escaped]);
}
function queryEscape(text) {
  return encodeURIComponent(text).replace(/[!'()*]/g, character => "%" + character.charCodeAt(0).toString(16).toUpperCase()).replace(/%20/g, "+");
}
function encodeQuery(params) {
  return Object.keys(params).sort().map(key => queryEscape(key) + "=" + queryEscape(String(params[key]))).join("&");
}
function validId(value) {
  return value !== "" && byteLength(value) <= 450 && value.trim() === value && value !== "." && value !== ".." && !/[/\\:?#%|"<>]/.test(value) && !/[\u0000-\u001f\u007f-\u009f]/.test(value);
}
function validCategory(category) {
  if (category === "") {
    return true;
  }
  if (byteLength(category) > 128 || /[|/\\\x00\r\n]/.test(category)) {
    return false;
  }
  return category === $as6 || validId(category) && !category.startsWith("@");
}
function guestExpired() {
  let $as35 = new Error("\u5267\u679C\u8BBF\u5BA2\u6388\u6743\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u8BD5");
  $as35.guestExpired = true;
  return $as35;
}
function newDeviceId() {
  let $as36 = host.randomBytes(16);
  $as36[6] = $as36[6] & 15 | 64;
  $as36[8] = $as36[8] & 63 | 128;
  let $as37 = host.hexEncode($as36);
  return $as37.slice(0, 8) + "-" + $as37.slice(8, 12) + "-" + $as37.slice(12, 16) + "-" + $as37.slice(16, 20) + "-" + $as37.slice(20);
}
function request(method, route, query, body, token, retryAuth, limit) {
  let $as38 = $as1 + route;
  if (query && Object.keys(query).length > 0) {
    $as38 += "?" + encodeQuery(query);
  }
  let $as39 = {
    "User-Agent": $as5,
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Referer: $as0 + "/",
    Origin: $as0
  };
  if (body !== "") {
    $as39["Content-Type"] = "application/json";
  }
  if (token !== "") {
    $as39.Authorization = "Bearer " + token;
  }
  let $as40 = {
    method,
    url: $as38,
    headers: $as39,
    body,
    limit,
    timeoutMs: 15e3
  };
  if (retryAuth && token !== "") {
    $as40.acceptStatus = [401, 403];
  }
  let $as41 = host.fetch($as40);
  if ($as41.status === 401 || $as41.status === 403) {
    throw guestExpired();
  }
  let $as42;
  try {
    $as42 = JSON.parse(host.preserveIntegers($as41.body));
  } catch ($as43) {
    throw new Error("\u5267\u679C\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u65E0\u6548");
  }
  return {
    value: $as42,
    headers: $as41.headers || {}
  };
}
function validToken(token) {
  return typeof token === "string" && token !== "" && byteLength(token) <= 8192 && !/[\u0000-\u0020\u007f-\uffff]/.test(token);
}
function guestToken() {
  let $as44 = host.cacheGet($as8);
  if ($as44 !== null) {
    return $as44;
  }
  return host.exclusive(() => {
    let $as45 = host.cacheGet($as8);
    if ($as45 !== null) {
      return $as45;
    }
    let $as46 = host.cacheGet($as9);
    if ($as46 === null) {
      $as46 = newDeviceId();
      host.cacheSet($as9, $as46, 0);
    }
    let $as47 = request("POST", "/auth/guest", null, JSON.stringify({
      deviceId: $as46
    }), "", false, 64 << 10);
    let $as48 = isRecord($as47.value) ? $as47.value : {};
    let $as49 = typeof $as48.token === "string" ? $as48.token : "";
    if ($as49 === "" && isRecord($as48.data) && typeof $as48.data.token === "string") {
      $as49 = $as48.data.token;
    }
    if (!validToken($as49)) {
      throw new Error("\u5267\u679C\u672A\u8FD4\u56DE\u6709\u6548\u7684\u8BBF\u5BA2\u6388\u6743");
    }
    host.cacheSet($as8, $as49, 0);
    return $as49;
  });
}
function apiGet(route, query, limit) {
  for (let $as50 = 0; $as50 < 2; $as50++) {
    let $as51 = guestToken();
    try {
      return request("GET", route, query, "", $as51, $as50 === 0, limit);
    } catch ($as52) {
      if ($as50 === 0 && $as52.guestExpired) {
        if (host.cacheGet($as8) === $as51) {
          host.cacheSet($as8, null, 0);
        }
        continue;
      }
      throw $as52;
    }
  }
  throw guestExpired();
}
function payload(value) {
  if (isRecord(value) && present(value.data) && !present(value.id) && !present(value.items) && !present(value.url)) {
    return value.data;
  }
  return value;
}
function categoryNames(row) {
  let $as53 = [];
  let $as54 = value => {
    let $as55 = "";
    if (isRecord(value)) {
      $as55 = typeof value.name === "string" ? value.name : "";
    } else if (typeof value === "string") {
      $as55 = value;
    }
    $as55 = $as55.trim();
    if ($as55 !== "" && Array.from($as55).length <= 48 && !$as53.includes($as55) && $as53.length < 24) {
      $as53.push($as55);
    }
  };
  $as54(row.category);
  if (Array.isArray(row.categories)) {
    row.categories.forEach($as54);
  }
  return $as53;
}
function dramaFromRow(row, sourceId) {
  row = isRecord(row) ? row : {};
  let $as56 = mapString(row, "id");
  let $as57 = mapString(row, "slug");
  let $as58 = typeof row.title === "string" ? row.title : "";
  if (!validId($as56) || $as58.trim() === "") {
    throw new Error("\u5267\u679C\u8FD4\u56DE\u7684\u5267\u96C6\u4FE1\u606F\u4E0D\u5B8C\u6574");
  }
  if (sourceId === "") {
    if (!validId($as57)) {
      throw new Error("\u5267\u679C\u8FD4\u56DE\u7684\u5267\u96C6\u5730\u5740\u65E0\u6548");
    }
    sourceId = $as57 + "-" + $as56;
  }
  if (!validId(sourceId) || !sourceId.endsWith("-" + $as56)) {
    throw new Error("\u5267\u679C\u8BE6\u60C5\u4E0E\u8BF7\u6C42\u5267\u96C6\u4E0D\u7B26");
  }
  let $as59 = 0;
  if (present(row.totalEpisodes)) {
    $as59 = integer(row.totalEpisodes, 1e5);
    if ($as59 === null) {
      throw new Error("\u5267\u679C\u96C6\u6570\u683C\u5F0F\u65E0\u6548");
    }
  }
  let $as60 = categoryNames(row);
  let $as61 = $as60.slice();
  let $as62 = mapString(row, "region");
  if ($as62 !== "") {
    $as61.push(truncate($as62, 48));
  }
  let $as63 = integer(row.year, 9999);
  if ($as63 !== null && $as63 >= 1e3) {
    $as61.push($as63 + "\u5E74");
  }
  let $as64 = mapString(row, "status");
  if ($as64 === "completed") {
    $as64 = "finished";
  }
  if ($as64 !== "finished" && $as64 !== "ongoing") {
    $as64 = "";
  }
  let $as65 = typeof row.description === "string" ? row.description : "";
  let $as66 = coverAddress($as4(row.coverUrl), $as0 + "/");
  return {
    id: host.dramaId(sourceId),
    source: host.source,
    sourceId,
    title: truncate($as58, 256),
    name: truncate($as58, 256),
    desc: truncate($as65, 12e3),
    intro: truncate($as65, 12e3),
    cover: $as66,
    coverUrl: $as66,
    totalEpisode: $as59,
    episodeCount: $as59,
    category: $as60.length > 0 ? $as60[0] : "\u77ED\u5267",
    channelName: $as7,
    tags: $as61,
    releaseStatus: $as64,
    score: mapString(row, "score")
  };
}
function fetchCatalogPage(page, category, query) {
  if (page < 1 || page > 1e6 || byteLength(query) > 1024 || !validCategory(category)) {
    throw new Error("\u5267\u679C\u76EE\u5F55\u67E5\u8BE2\u53C2\u6570\u65E0\u6548");
  }
  let $as67 = {
    page: String(page)
  };
  if (query !== "") {
    $as67.q = query;
  } else if (category === $as6) {
    $as67.sort = "new";
  } else if (category === "") {
    $as67.sort = "hot";
  } else {
    $as67.category = category;
  }
  let $as68 = apiGet("/dramas", $as67, 4 << 20);
  let $as69 = payload($as68.value);
  let $as70 = isRecord($as69) ? $as69.items : void 0;
  if (!Array.isArray($as70) || $as70.length > 500) {
    throw new Error("\u5267\u679C\u76EE\u5F55\u6570\u636E\u683C\u5F0F\u65E0\u6548");
  }
  let $as71 = 20;
  if (present($as69.pageSize)) {
    $as71 = integer($as69.pageSize, 500);
    if ($as71 === null || $as71 < 1) {
      throw new Error("\u5267\u679C\u5206\u9875\u6570\u636E\u683C\u5F0F\u65E0\u6548");
    }
  }
  if (present($as69.page) && integer($as69.page, 1e6) !== page) {
    throw new Error("\u5267\u679C\u8FD4\u56DE\u7684\u9875\u7801\u4E0E\u8BF7\u6C42\u4E0D\u7B26");
  }
  if ($as70.length > $as71) {
    throw new Error("\u5267\u679C\u5206\u9875\u6570\u636E\u683C\u5F0F\u65E0\u6548");
  }
  let $as72 = $as70.length >= $as71;
  if (present($as69.total)) {
    let $as75 = integer($as69.total, 1e8);
    if ($as75 === null || $as75 < $as70.length) {
      throw new Error("\u5267\u679C\u5206\u9875\u603B\u6570\u65E0\u6548");
    }
    $as72 = page < Math.floor(($as75 + $as71 - 1) / $as71);
  }
  if ($as72 && $as70.length === 0) {
    throw new Error("\u5267\u679C\u672A\u8FD4\u56DE\u5E94\u6709\u7684\u76EE\u5F55\u9875\uFF0C\u8BF7\u91CD\u8BD5");
  }
  let $as73 = [];
  let $as74 = /* @__PURE__ */new Set();
  for (let $as76 of $as70) {
    let $as77 = dramaFromRow($as76, "");
    if ($as74.has($as77.id)) {
      throw new Error("\u5267\u679C\u76EE\u5F55\u5305\u542B\u91CD\u590D\u5267\u96C6\uFF0C\u8BF7\u91CD\u8BD5");
    }
    $as74.add($as77.id);
    $as73.push($as77);
  }
  return {
    items: $as73,
    hasMore: $as72
  };
}
function parseExpiration(value) {
  let $as78 = nativeText(value);
  if (/^[+-]?\d+$/.test($as78)) {
    let $as79 = Number($as78);
    if ($as79 > 0 && $as79 <= 253402300799e3) {
      return $as79 > 1e11 ? $as79 : $as79 * 1e3;
    }
  }
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test($as78)) {
    let $as80 = Date.parse($as78.replace(/(\.\d{3})\d+/, "$1"));
    return isNaN($as80) ? null : $as80;
  }
  return null;
}
let $as12 = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11
};
function cookieExpires(value) {
  let $as81 = value.match(/^[A-Z][a-z]{2}, (\d{2})[ -]([A-Z][a-z]{2})[ -](\d{4}) (\d{2}):(\d{2}):(\d{2}) [A-Z]+$/);
  if (!$as81 || !Reflect.apply(Object.prototype.hasOwnProperty, $as12, [$as81[2]])) {
    return null;
  }
  return Date.UTC(parseInt($as81[3], 10), $as12[$as81[2]], parseInt($as81[1], 10), parseInt($as81[4], 10), parseInt($as81[5], 10), parseInt($as81[6], 10));
}
function cookieValue(raw) {
  if (raw.length > 1 && raw[0] === '"' && raw[raw.length - 1] === '"') {
    raw = raw.slice(1, -1);
  }
  return /^[\u0020\u0021\u0023-\u002b\u002d-\u003a\u003c-\u005b\u005d-\u007e]*$/.test(raw) ? raw : null;
}
function parseSetCookie(line) {
  let $as82 = line.trim().split(";");
  if ($as82.length === 1 && $as82[0] === "") {
    return null;
  }
  let $as83 = $as82[0].trim();
  let $as84 = $as83.indexOf("=");
  if ($as84 < 0) {
    return null;
  }
  let $as85 = $as83.slice(0, $as84).trim();
  let $as86 = cookieValue($as83.slice($as84 + 1));
  if ($as85 === "" || $as86 === null) {
    return null;
  }
  let $as87 = {
    name: $as85,
    value: $as86,
    expires: null,
    maxAge: 0
  };
  for (let $as88 = 1; $as88 < $as82.length; $as88++) {
    let $as89 = $as82[$as88].trim();
    if ($as89 === "") {
      continue;
    }
    let $as90 = $as89.indexOf("=");
    let $as91 = ($as90 < 0 ? $as89 : $as89.slice(0, $as90)).toLowerCase();
    let $as92 = cookieValue($as90 < 0 ? "" : $as89.slice($as90 + 1));
    if ($as92 === null) {
      continue;
    }
    if ($as91 === "max-age") {
      if (!/^[+-]?\d+$/.test($as92) || $as92 !== "0" && $as92[0] === "0") {
        continue;
      }
      let $as93 = parseInt($as92, 10);
      $as87.maxAge = $as93 <= 0 ? -1 : $as93;
    } else if ($as91 === "expires") {
      $as87.expires = cookieExpires($as92);
    }
  }
  return $as87;
}
function mediaCredentials(headers, address, expiration) {
  let $as94 = Array.isArray(headers["Set-Cookie"]) ? headers["Set-Cookie"] : [];
  let $as95 = {};
  let $as96 = parseExpiration(expiration);
  let $as97 = value => {
    if (value !== null && ($as96 === null || value < $as96)) {
      $as96 = value;
    }
  };
  for (let $as100 of $as94) {
    let $as101 = parseSetCookie($as100);
    if ($as101 && $as10.includes($as101.name)) {
      $as95[$as101.name] = $as101.value;
      $as97($as101.expires);
      if ($as101.maxAge !== 0) {
        $as97(Date.now() + Math.min($as101.maxAge, 86400 * 365) * 1e3);
      }
    }
  }
  for (let $as102 of $as94) {
    let $as103 = 0;
    for (let $as104 of $as102.matchAll($as11)) {
      if (++$as103 > 12) {
        break;
      }
      $as95["CloudFront-" + $as104[1]] = $as104[2];
    }
  }
  let $as98 = [];
  for (let $as105 of $as10) {
    let $as106 = $as95[$as105] || "";
    if ($as106 === "" || byteLength($as106) > 8192 || /[,;"\\]/.test($as106) || /[\u0000-\u0020\u007f-\uffff]/.test($as106)) {
      throw new Error("\u5267\u679C\u672A\u8FD4\u56DE\u5B8C\u6574\u7684\u5A92\u4F53\u51ED\u8BC1\uFF0C\u8BF7\u91CD\u8BD5");
    }
    $as98.push($as105 + "=" + $as106);
  }
  if ($as96 !== null && Date.now() >= $as96) {
    throw new Error("\u5267\u679C\u8FD4\u56DE\u7684\u5A92\u4F53\u51ED\u8BC1\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u8BD5\uFF1B\u53CD\u590D\u51FA\u73B0\u65F6\u8BF7\u68C0\u67E5\u8BBE\u5907\u65F6\u95F4");
  }
  let $as99 = parseAddress(address);
  if (!$as99 || !httpAddress(address)) {
    throw new Error("\u5267\u679C\u64AD\u653E\u5730\u5740\u65E0\u6548");
  }
  return {
    cookie: $as98.join("; "),
    origin: origin($as99),
    referer: $as0 + "/",
    userAgent: $as5,
    expiresMs: $as96 === null ? 0 : $as96
  };
}
module.exports = {
  validCategory,
  categories() {
    let $as107 = payload(apiGet("/categories", null, 256 << 10).value);
    if (!Array.isArray($as107) || $as107.length > 1e3) {
      throw new Error("\u5267\u679C\u5206\u7C7B\u6570\u636E\u683C\u5F0F\u65E0\u6548");
    }
    let $as108 = [{
      id: $as6,
      name: "\u6700\u65B0"
    }];
    let $as109 = /* @__PURE__ */new Set([$as6]);
    for (let $as110 of $as107) {
      let $as111 = mapString($as110, "slug");
      let $as112 = mapString($as110, "name");
      if ($as111 === "hot") {
        continue;
      }
      if (!validCategory($as111) || $as111 === "" || $as112 === "" || Array.from($as112).length > 48 || $as109.has($as111)) {
        throw new Error("\u5267\u679C\u5206\u7C7B\u6570\u636E\u5305\u542B\u65E0\u6548\u6216\u91CD\u590D\u6761\u76EE");
      }
      $as109.add($as111);
      $as108.push({
        id: $as111,
        name: $as112
      });
    }
    return $as108;
  },
  catalogPage(page, category) {
    return fetchCatalogPage(page, category, "");
  },
  search(page, query) {
    return fetchCatalogPage(page, "", query);
  },
  detail(sourceId) {
    if (!validId(sourceId)) {
      throw new Error("\u5267\u679C\u5267\u96C6\u5730\u5740\u65E0\u6548");
    }
    let $as113 = payload(apiGet("/dramas/" + pathEscape(sourceId), null, 8 << 20).value);
    let $as114 = dramaFromRow($as113, sourceId);
    let $as115 = $as113.episodes;
    if (!Array.isArray($as115) || $as115.length > 1e4) {
      throw new Error("\u5267\u679C\u5206\u96C6\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
    }
    let $as116 = [];
    let $as117 = /* @__PURE__ */new Set();
    let $as118 = /* @__PURE__ */new Set();
    $as115.forEach((entry, index) => {
      let $as119 = isRecord(entry) ? entry : {};
      if ($as119.playable === false) {
        return;
      }
      let $as120 = mapString($as119, "id");
      if (!validId($as120) || $as117.has($as120)) {
        throw new Error("\u5267\u679C\u5206\u96C6\u76EE\u5F55\u5305\u542B\u65E0\u6548\u6216\u91CD\u590D\u5206\u96C6");
      }
      let $as121 = index + 1;
      if (present($as119.epNo)) {
        $as121 = integer($as119.epNo, 1e5);
        if ($as121 === null) {
          throw new Error("\u5267\u679C\u5206\u96C6\u7F16\u53F7\u65E0\u6548");
        }
        if ($as121 === 0) {
          $as121 = index + 1;
        }
      }
      if ($as118.has($as121)) {
        throw new Error("\u5267\u679C\u5206\u96C6\u7F16\u53F7\u91CD\u590D\uFF0C\u8BF7\u5237\u65B0\u76EE\u5F55");
      }
      $as117.add($as120);
      $as118.add($as121);
      $as116.push({
        id: host.chapterId(sourceId, $as120),
        source: host.source,
        title: "\u7B2C " + $as121 + " \u96C6",
        currentEpisode: $as121,
        videoUrl: "huangju-play://" + pathEscape($as120),
        referer: $as0 + "/"
      });
    });
    $as116.sort((left, right) => left.currentEpisode - right.currentEpisode);
    return {
      drama: $as114,
      chapters: $as116
    };
  },
  resolveMedia(task) {
    let $as122 = host.source + ":";
    let $as123 = task.dramaId.startsWith($as122) ? task.dramaId.slice($as122.length).trim() : "";
    let $as124 = host.chapterId($as123, "");
    if (!validId($as123) || !task.chapter.id.startsWith($as124)) {
      throw new Error("\u5267\u679C\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as125 = task.chapter.id.slice($as124.length);
    if (!validId($as125)) {
      throw new Error("\u5267\u679C\u5206\u96C6\u5730\u5740\u65E0\u6548");
    }
    let $as126 = apiGet("/play/" + pathEscape($as125), null, 64 << 10);
    let $as127 = payload($as126.value);
    let $as128 = isRecord($as127) && typeof $as127.url === "string" ? $as4($as127.url) : "";
    let $as129 = mediaCredentials($as126.headers, $as128, isRecord($as127) ? $as127.expiresAt : void 0);
    let $as130 = {
      url: $as128,
      referer: $as129.referer,
      credentials: $as129
    };
    if (parseAddress($as128).path.toLowerCase().endsWith(".m3u8")) {
      let $as131;
      try {
        $as131 = host.fetchPlaylist({
          url: $as128,
          referer: $as130.referer,
          credentials: $as129
        });
      } catch ($as132) {
        throw new Error("\u83B7\u53D6\u5267\u679C\u64AD\u653E\u5217\u8868\u5931\u8D25\uFF1A" + $as132.message);
      }
      $as130.playlist = $as131.playlist;
      $as130.url = $as131.url;
      $as130.durationMs = $as131.durationMs;
    }
    return $as130;
  }
};
