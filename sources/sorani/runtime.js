let $as0 = "https://www.sorani.net";
let $as1 = "https://api.sorani.cc/sorani-cms/api";
let $as2 = "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";
let $as3 = "\u9752\u7A7A\u6B21\u5143";
let $as4 = "anime_jp_m3u8";
let $as5 = 24;
let $as6 = "session";
let $as7 = "login";
let $as8 = 5 * 60 * 1e3;
let $as9 = /^[A-Za-z0-9_-]{1,128}$/;
let $as10 = "\u9752\u7A7A\u6B21\u5143\u9700\u8981\u767B\u5F55\u540E\u624D\u80FD\u64AD\u653E\uFF0C\u8BF7\u5728 \u8BBE\u7F6E > \u7AD9\u6E90 > \u7AD9\u6E90\u8D26\u53F7 \u4E2D\u767B\u5F55\u9752\u7A7A\u8D26\u53F7";
let $as11 = "\u9752\u7A7A\u6B21\u5143\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u5728 \u8BBE\u7F6E > \u7AD9\u6E90 > \u7AD9\u6E90\u8D26\u53F7 \u4E2D\u91CD\u65B0\u767B\u5F55";
let $as12 = [{
  id: "1",
  name: "TV\u756A\u5267"
}, {
  id: "2",
  name: "\u5267\u573A\u52A8\u753B"
}, {
  id: "5",
  name: "\u7279\u6444\u5267\u573A"
}];
function loginError(message) {
  let $as13 = new Error(message);
  $as13.loginRequired = true;
  return $as13;
}
function apiError(code, message) {
  let $as14 = new Error("\u9752\u7A7A\u6B21\u5143\u63A5\u53E3\u9519\u8BEF\uFF1A" + message);
  $as14.apiCode = code;
  $as14.apiMessage = message;
  return $as14;
}
function truncate(text2, limit) {
  let $as15 = text2.trim();
  let $as16 = Array.from($as15);
  return $as16.length <= limit ? $as15 : $as16.slice(0, limit).join("") + "...";
}
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function text(value) {
  if (typeof value === "string") {
    return value.trim();
  }
  if (typeof value === "number") {
    return String(Math.trunc(value));
  }
  if (Array.isArray(value)) {
    for (let $as17 of value) {
      let $as18 = text($as17);
      if ($as18 !== "") {
        return $as18;
      }
    }
  } else if (isRecord(value)) {
    for (let $as19 of ["url", "src", "cover", "image", "pic"]) {
      let $as20 = text(value[$as19]);
      if ($as20 !== "") {
        return $as20;
      }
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
      if ($as22.trim() !== "") {
        return $as22.trim();
      }
    } else if (typeof $as22 === "boolean" || typeof $as22 === "number") {
      return String($as22);
    }
  }
  return "";
}
function mapStringList(row, ...keys) {
  let $as23 = [];
  let $as24 = value => {
    value = value.trim();
    if (value !== "" && !$as23.includes(value)) {
      $as23.push(value);
    }
  };
  for (let $as25 of keys) {
    let $as26 = row[$as25];
    if (typeof $as26 === "string") {
      $as26.split(/[,/，、]/).forEach($as24);
    } else if (Array.isArray($as26)) {
      for (let $as27 of $as26) {
        if (isRecord($as27)) {
          $as24(mapString($as27, "name", "title", "label", "tag"));
        } else {
          $as24(String($as27));
        }
      }
    }
  }
  return $as23;
}
function wholeNumber(value) {
  let $as28 = text(value);
  return /^[+-]?\d+$/.test($as28) ? parseInt($as28, 10) : NaN;
}
function numericId(value) {
  let $as29 = String(value).trim();
  return $as29.length <= 64 && /^[+-]?\d+$/.test($as29) && parseInt($as29, 10) > 0;
}
function validCategory(category) {
  if (category === "") {
    return true;
  }
  return category.length <= 128 && !/[|/\\\x00\r\n]/.test(category) && $as12.some(entry => entry.id === category);
}
function httpUrl(raw) {
  let $as30;
  try {
    $as30 = host.parseUrl(raw);
  } catch ($as32) {
    return null;
  }
  let $as31 = $as30.scheme === "https" || $as30.scheme === "http";
  return $as31 && $as30.hostname !== "" && !$as30.userInfo ? $as30 : null;
}
function coverAddress(value) {
  if (Array.isArray(value)) {
    for (let $as35 of value) {
      let $as36 = coverAddress($as35);
      if ($as36 !== "") {
        return $as36;
      }
    }
    return "";
  }
  if (isRecord(value)) {
    for (let $as37 of ["url", "contentUrl", "thumbnailUrl"]) {
      let $as38 = coverAddress(value[$as37]);
      if ($as38 !== "") {
        return $as38;
      }
    }
    return "";
  }
  if (typeof value !== "string" || value.trim() === "") {
    return "";
  }
  let $as33 = value.trim();
  if ($as33.startsWith("//")) {
    $as33 = "https:" + $as33;
  } else if ($as33.startsWith("/")) {
    $as33 = $as0 + $as33;
  } else if (!/^[a-z][a-z0-9+.-]*:/i.test($as33)) {
    $as33 = $as0 + "/" + $as33;
  }
  let $as34 = httpUrl($as33);
  return $as34 ? $as34.href : "";
}
function firstValue(row, ...keys) {
  for (let $as39 of keys) {
    if ($as39 in row && text(row[$as39]) !== "") {
      return row[$as39];
    }
  }
  return null;
}
function leadingYear(value) {
  let $as40 = value.trim().slice(0, 4);
  if (!/^\d{4}$/.test($as40)) {
    return "";
  }
  let $as41 = parseInt($as40, 10);
  return $as41 >= 1900 && $as41 <= 2200 ? $as40 : "";
}
function queryString(values) {
  return Object.keys(values).sort().map(key => encodeURIComponent(key) + "=" + encodeURIComponent(values[key]).replace(/%20/g, "+")).join("&");
}
function call(method, route, query, body, bearer, limit) {
  let $as42 = $as1 + route;
  if (query && Object.keys(query).length > 0) {
    $as42 += "?" + queryString(query);
  }
  let $as43 = {
    "User-Agent": $as2,
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Referer: $as0 + "/",
    Origin: $as0
  };
  let $as44 = {
    method,
    url: $as42,
    headers: $as43,
    limit: limit || 4 << 20,
    timeoutMs: 15e3
  };
  if (body !== null && body !== void 0) {
    $as44.body = JSON.stringify(body);
    $as43["Content-Type"] = "application/json";
  }
  if (bearer) {
    $as43.Authorization = "Bearer " + bearer;
  }
  let $as45 = host.fetch($as44);
  let $as46;
  try {
    $as46 = JSON.parse($as45.body);
  } catch ($as47) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u65E0\u6548");
  }
  if (isRecord($as46)) {
    let $as48 = text($as46.code);
    if ($as48 !== "" && $as48 !== "200") {
      throw apiError($as48, truncate(mapString($as46, "message", "msg") || "\u4E0A\u6E38\u8FD4\u56DE\u9519\u8BEF\u7801 " + $as48, 120));
    }
  }
  return $as46;
}
function payloadOf(value) {
  return isRecord(value) && "data" in value ? value.data : value;
}
function recordList(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }
  if (isRecord(payload)) {
    for (let $as49 of ["records", "list", "items", "rows"]) {
      if (Array.isArray(payload[$as49])) {
        return payload[$as49];
      }
    }
  }
  return null;
}
function dramaFromRow(row) {
  if (!isRecord(row)) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u7684\u5267\u96C6\u4FE1\u606F\u4E0D\u5B8C\u6574");
  }
  let $as50 = mapString(row, "id", "videoId");
  let $as51 = mapString(row, "title", "name", "videoTitle");
  if (!numericId($as50) || $as51 === "") {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u7684\u5267\u96C6\u4FE1\u606F\u4E0D\u5B8C\u6574");
  }
  let $as52 = truncate(mapString(row, "summary", "description", "intro", "desc"), 12e3);
  let $as53 = coverAddress(firstValue(row, "cover", "coverLarge", "coverSmall", "coverThumb", "backgroundImage"));
  let $as54 = 0;
  for (let $as60 of ["episodeCount", "totalEpisode", "episodes", "total"]) {
    let $as61 = wholeNumber(row[$as60]);
    if ($as61 > $as54 && $as61 <= 1e5) {
      $as54 = $as61;
    }
  }
  let $as55 = mapString(row, "categoryName", "category");
  let $as56 = [];
  let $as57 = value => {
    value = value.trim();
    if (value !== "" && !$as56.includes(value) && Array.from(value).length <= 48 && $as56.length < 16) {
      $as56.push(value);
    }
  };
  mapStringList(row, "tags", "tagList", "categoryTags").forEach($as57);
  $as57(truncate(mapString(row, "alias"), 48));
  $as57(truncate(mapString(row, "area"), 48));
  let $as58 = leadingYear(mapString(row, "year", "publishDate"));
  if ($as58 !== "") {
    $as57($as58 + "\u5E74");
  }
  let $as59 = mapString(row, "actors", "actor");
  if ($as59 !== "") {
    $as57("\u58F0\u4F18 " + truncate($as59, 32));
  }
  return {
    id: host.dramaId($as50),
    source: host.source,
    sourceId: $as50,
    title: truncate($as51, 256),
    name: truncate($as51, 256),
    desc: $as52,
    intro: $as52,
    cover: $as53,
    coverUrl: $as53,
    totalEpisode: $as54,
    episodeCount: $as54,
    category: $as55 || "\u756A\u5267",
    channelName: $as3,
    tags: $as56,
    score: mapString(row, "bangumiRating", "score")
  };
}
function page(pageNumber, category, query) {
  if (pageNumber < 1 || pageNumber > 1e5) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u76EE\u5F55\u9875\u7801\u65E0\u6548");
  }
  if (!validCategory(category)) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u5185\u5BB9\u5206\u7C7B\u65E0\u6548");
  }
  if (query.length > 256) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u641C\u7D22\u5173\u952E\u8BCD\u8FC7\u957F");
  }
  let $as62 = {
    page: String(pageNumber),
    size: String($as5)
  };
  let $as63 = "/video";
  if (query !== "") {
    $as63 = "/video/search";
    $as62.keyword = query;
  } else if (category !== "") {
    $as62.categoryId = category;
  }
  let $as64 = payloadOf(call("GET", $as63, $as62, null, "", 4 << 20));
  let $as65 = recordList($as64);
  if (!$as65 || $as65.length > 500) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u76EE\u5F55\u6570\u636E\u683C\u5F0F\u65E0\u6548");
  }
  let $as66 = $as65.length >= $as5;
  if (isRecord($as64)) {
    let $as68 = wholeNumber($as64.total);
    if ($as68 >= 0 && $as68 <= 1e8) {
      $as66 = pageNumber * $as5 < $as68;
    }
  }
  if ($as66 && $as65.length === 0) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u672A\u8FD4\u56DE\u5E94\u6709\u7684\u76EE\u5F55\u9875\uFF0C\u8BF7\u91CD\u8BD5");
  }
  let $as67 = $as65.map(dramaFromRow);
  if (new Set($as67.map(drama => drama.id)).size !== $as67.length) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u76EE\u5F55\u5305\u542B\u91CD\u590D\u5267\u96C6\uFF0C\u8BF7\u91CD\u8BD5");
  }
  return {
    items: $as67,
    hasMore: $as66
  };
}
function base64UrlText(encoded) {
  let $as69 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  let $as70 = 0;
  let $as71 = 0;
  let $as72 = "";
  for (let $as73 of encoded) {
    let $as74 = $as69.indexOf($as73);
    if ($as74 < 0) {
      throw new Error("invalid base64url");
    }
    $as70 = $as70 << 6 | $as74;
    $as71 += 6;
    if ($as71 >= 8) {
      $as71 -= 8;
      $as72 += "%" + ($as70 >> $as71 & 255).toString(16).padStart(2, "0");
    }
  }
  return decodeURIComponent($as72);
}
function tokenExpiryMs(token) {
  let $as75 = String(token || "").split(".");
  if (token.length > 4096 || $as75.length !== 3 || $as75[2] === "") {
    return 0;
  }
  try {
    let $as76 = JSON.parse(base64UrlText($as75[1]));
    return typeof $as76.exp === "number" && $as76.exp > 0 ? $as76.exp * 1e3 : 0;
  } catch ($as77) {
    return 0;
  }
}
function loadSession() {
  let $as78 = {
    version: 1,
    accessToken: "",
    refreshToken: "",
    name: ""
  };
  let $as79 = host.loadState($as6);
  if ($as79 === "" || $as79.length > 32 * 1024) {
    return $as78;
  }
  let $as80;
  try {
    $as80 = JSON.parse($as79);
  } catch ($as82) {
    return $as78;
  }
  let $as81 = isRecord($as80) && $as80.version === 1 && tokenExpiryMs($as80.accessToken) > 0 && Date.now() < tokenExpiryMs($as80.refreshToken);
  return $as81 ? $as80 : $as78;
}
function saveSession(session) {
  host.saveState($as6, session.refreshToken ? JSON.stringify(session) : "");
}
function sessionFromLogin(value, name) {
  let $as83 = payloadOf(value);
  let $as84 = mapString($as83, "token");
  let $as85 = mapString($as83, "refreshToken");
  if (tokenExpiryMs($as84) === 0 || tokenExpiryMs($as85) === 0) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u672A\u8FD4\u56DE\u6709\u6548\u7684\u767B\u5F55\u51ED\u8BC1");
  }
  if (isRecord($as83.user)) {
    name = mapString($as83.user, "displayName", "username") || name;
  }
  return {
    version: 1,
    accessToken: $as84,
    refreshToken: $as85,
    name: truncate(name, 64)
  };
}
function refresh(session) {
  let $as86;
  try {
    $as86 = call("POST", "/auth/refresh", null, null, session.refreshToken, 256 << 10);
  } catch ($as88) {
    if ($as88.apiCode === "401" || $as88.apiCode === "403") {
      saveSession({
        refreshToken: ""
      });
      throw loginError($as11);
    }
    throw $as88;
  }
  let $as87 = sessionFromLogin($as86, session.name);
  saveSession($as87);
  return $as87.accessToken;
}
function accessToken() {
  return host.exclusive(() => {
    let $as89 = loadSession();
    if ($as89.refreshToken === "") {
      return "";
    }
    return tokenExpiryMs($as89.accessToken) - Date.now() > $as8 ? $as89.accessToken : refresh($as89);
  });
}
function renew(rejected) {
  return host.exclusive(() => {
    let $as90 = loadSession();
    if ($as90.refreshToken === "") {
      throw loginError($as11);
    }
    return $as90.accessToken !== rejected ? $as90.accessToken : refresh($as90);
  });
}
function accountStatus() {
  let $as91 = host.exclusive(loadSession);
  return {
    loggedIn: $as91.refreshToken !== "",
    name: $as91.name
  };
}
function captcha() {
  let $as92 = payloadOf(call("POST", "/auth/behavior-captcha/generate", {
    scene: $as7
  }, {}, "", 2 << 20));
  let $as93 = mapString($as92, "type");
  if ($as93 !== "SLIDER") {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u4E86\u6682\u4E0D\u652F\u6301\u7684\u9A8C\u8BC1\u65B9\u5F0F\uFF08" + truncate($as93, 32) + "\uFF09\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
  }
  let $as94 = key => {
    let $as97 = wholeNumber($as92[key]);
    return $as97 > 0 && $as97 <= 4e3 ? $as97 : 0;
  };
  let $as95 = {
    id: mapString($as92, "id"),
    backgroundImage: mapString($as92, "backgroundImage"),
    templateImage: mapString($as92, "templateImage"),
    backgroundWidth: $as94("backgroundImageWidth"),
    backgroundHeight: $as94("backgroundImageHeight"),
    templateWidth: $as94("templateImageWidth"),
    templateHeight: $as94("templateImageHeight")
  };
  let $as96 = $as9.test($as95.id) && $as95.backgroundImage.startsWith("data:image/") && $as95.templateImage.startsWith("data:image/") && $as95.backgroundWidth > 0 && $as95.backgroundHeight > 0 && $as95.templateWidth > 0 && $as95.templateHeight > 0;
  if (!$as96) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u9A8C\u8BC1\u7801\u6570\u636E\u65E0\u6548\uFF0C\u8BF7\u91CD\u8BD5");
  }
  return $as95;
}
function validTrack(track) {
  let $as98 = value => Number.isInteger(value) && value > 0 && value <= 4e3;
  if (!isRecord(track) || !Array.isArray(track.trackList)) {
    return false;
  }
  let $as99 = $as98(track.bgImageWidth) && $as98(track.bgImageHeight) && $as98(track.templateImageWidth) && $as98(track.templateImageHeight);
  if (!$as99 || !(track.startTime > 0) || !(track.stopTime >= track.startTime) || track.trackList.length < 2 || track.trackList.length > 5e3) {
    return false;
  }
  return track.trackList.every(point => isRecord(point) && ["down", "move", "up"].includes(point.type) && point.t >= 0);
}
function login(input) {
  let $as100 = String(input.identifier || "").trim();
  let $as101 = String(input.password || "");
  if ($as100 === "" || $as100.length > 128) {
    throw new Error("\u8BF7\u8F93\u5165\u9752\u7A7A\u6B21\u5143\u7528\u6237\u540D\u6216\u90AE\u7BB1");
  }
  if ($as101 === "" || $as101.length > 128) {
    throw new Error("\u8BF7\u8F93\u5165\u9752\u7A7A\u6B21\u5143\u5BC6\u7801");
  }
  if (!$as9.test(String(input.captchaId || "")) || !validTrack(input.track)) {
    throw new Error("\u5B89\u5168\u9A8C\u8BC1\u6570\u636E\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
  }
  let $as102;
  try {
    $as102 = call("POST", "/auth/behavior-captcha/verify", {
      scene: $as7
    }, {
      id: input.captchaId,
      data: input.track
    }, "", 64 << 10);
  } catch ($as106) {
    if ($as106.apiCode) {
      throw new Error("\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF08" + $as106.apiMessage + "\uFF09\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
    }
    throw $as106;
  }
  let $as103 = mapString(payloadOf($as102), "token");
  if ($as103 === "" || $as103.length > 4096) {
    throw new Error("\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
  }
  let $as104 = call("POST", "/auth/login", null, {
    identifier: $as100,
    password: $as101,
    captchaToken: $as103
  }, "", 256 << 10);
  let $as105 = sessionFromLogin($as104, $as100);
  host.exclusive(() => saveSession($as105));
  return {
    loggedIn: true,
    name: $as105.name
  };
}
function logout() {
  let $as107 = host.exclusive(() => {
    let $as108 = loadSession();
    saveSession({
      refreshToken: ""
    });
    return $as108.accessToken;
  });
  if ($as107 !== "") {
    try {
      call("POST", "/auth/logout", null, null, $as107, 64 << 10);
    } catch ($as109) {
      host.log("\u9000\u51FA\u767B\u5F55\u8BF7\u6C42\u5931\u8D25\uFF1A" + $as109.message);
    }
  }
  return {
    loggedIn: false,
    name: ""
  };
}
function play(episodeId, token) {
  let $as110 = "/video/episode/" + encodeURIComponent(episodeId) + "/play";
  let $as111 = payloadOf(call("GET", $as110, {
    lineCode: $as4
  }, null, token, 64 << 10));
  return isRecord($as111) ? $as111 : {};
}
function loginRejected(row) {
  return row.canPlay === false && mapString(row, "message").includes("\u767B\u5F55");
}
module.exports = {
  validCategory,
  categories() {
    return $as12;
  },
  catalogPage(pageNumber, category) {
    return page(pageNumber, category, "");
  },
  search(pageNumber, query) {
    return page(pageNumber, "", query);
  },
  detail(sourceId) {
    if (!numericId(sourceId)) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u5267\u96C6 ID \u65E0\u6548");
    }
    let $as112 = payloadOf(call("GET", "/video/" + encodeURIComponent(sourceId), null, null, "", 8 << 20));
    if (!isRecord($as112)) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u8BE6\u60C5\u6570\u636E\u683C\u5F0F\u65E0\u6548");
    }
    let $as113 = dramaFromRow($as112);
    if ($as113.sourceId !== sourceId) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u8BE6\u60C5\u4E0E\u8BF7\u6C42\u5267\u96C6\u4E0D\u7B26");
    }
    if (!Array.isArray($as112.episodes) || $as112.episodes.length > 1e4) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
    }
    let $as114 = [];
    let $as115 = /* @__PURE__ */new Set();
    let $as116 = /* @__PURE__ */new Set();
    $as112.episodes.forEach((episode, index) => {
      if (!isRecord(episode) || episode.enabled === false) {
        return;
      }
      let $as117 = mapString(episode, "episodeId", "id");
      if (!numericId($as117) || $as115.has($as117)) {
        throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6\u76EE\u5F55\u5305\u542B\u65E0\u6548\u6216\u91CD\u590D\u5206\u96C6");
      }
      let $as118 = wholeNumber(episode.episodeOrder);
      let $as119 = $as118 > 0 && $as118 <= 1e5 ? $as118 : index + 1;
      if ($as116.has($as119)) {
        throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6\u7F16\u53F7\u91CD\u590D\uFF0C\u8BF7\u5237\u65B0\u76EE\u5F55");
      }
      $as115.add($as117);
      $as116.add($as119);
      let $as120 = mapString(episode, "episodeLabel", "title", "displayTitle") || "\u7B2C " + $as119 + " \u96C6";
      $as114.push({
        id: host.chapterId(sourceId, $as117),
        source: host.source,
        title: truncate($as120, 128),
        currentEpisode: $as119,
        videoUrl: "sorani-play://" + encodeURIComponent($as117),
        referer: $as0 + "/"
      });
    });
    $as114.sort((left, right) => left.currentEpisode - right.currentEpisode);
    return {
      drama: $as113,
      chapters: $as114
    };
  },
  resolveMedia(task) {
    let $as121 = host.source + ":";
    let $as122 = task.dramaId.startsWith($as121) ? task.dramaId.slice($as121.length).trim() : "";
    let $as123 = host.chapterId($as122, "");
    if (!numericId($as122) || !task.chapter.id.startsWith($as123)) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as124 = task.chapter.id.slice($as123.length);
    if (!numericId($as124)) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6 ID \u65E0\u6548");
    }
    let $as125 = accessToken();
    let $as126 = play($as124, $as125);
    if ($as125 !== "" && loginRejected($as126)) {
      $as125 = renew($as125);
      $as126 = play($as124, $as125);
    }
    if ($as126.canPlay === false) {
      if (loginRejected($as126)) {
        throw loginError($as125 === "" ? $as10 : $as11);
      }
      let $as130 = mapString($as126, "message");
      throw new Error($as130 !== "" ? "\u9752\u7A7A\u6B21\u5143\uFF1A" + truncate($as130, 120) : "\u9752\u7A7A\u6B21\u5143\u8BE5\u5206\u96C6\u6682\u4E0D\u53EF\u64AD\u653E");
    }
    let $as127 = mapString($as126, "playUrl", "url");
    if ($as127 === "") {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u8BE5\u5206\u96C6\u6682\u65E0\u53EF\u7528\u64AD\u653E\u5730\u5740\uFF08\u7EBF\u8DEF " + $as4 + "\uFF09");
    }
    let $as128 = httpUrl($as127);
    if (!$as128) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u64AD\u653E\u5730\u5740\u65E0\u6548");
    }
    let $as129 = {
      url: $as127,
      referer: $as0 + "/"
    };
    if ($as128.path.toLowerCase().endsWith(".m3u8")) {
      let $as131;
      try {
        $as131 = host.fetchPlaylist({
          url: $as129.url,
          referer: $as129.referer
        });
      } catch ($as132) {
        throw new Error("\u83B7\u53D6\u9752\u7A7A\u6B21\u5143\u64AD\u653E\u5217\u8868\u5931\u8D25\uFF1A" + $as132.message);
      }
      if (!$as131.playlist.replace(/^﻿/, "").trim().startsWith("#EXTM3U")) {
        throw new Error("\u9752\u7A7A\u6B21\u5143\u672A\u8FD4\u56DE\u6709\u6548 M3U8\uFF0C\u94FE\u63A5\u53EF\u80FD\u5DF2\u5931\u6548");
      }
      $as129.playlist = $as131.playlist;
      $as129.url = $as131.url;
      $as129.durationMs = $as131.durationMs;
    }
    return $as129;
  },
  account(command, input) {
    switch (command) {
      case "":
        return accountStatus();
      case "captcha":
        return captcha();
      case "login":
        return login(isRecord(input) ? input : {});
      case "logout":
        return logout();
    }
    throw new Error("\u4E0D\u652F\u6301\u7684\u5E94\u7528\u64CD\u4F5C");
  }
};
