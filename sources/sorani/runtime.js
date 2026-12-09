let $as0 = "https://www.sorani.net";
let $as1 = "https://api.sorani.cc/sorani-cms/api";
let $as2 = "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";
let $as3 = "\u9752\u7A7A\u6B21\u5143";
let $as4 = "anime_jp_m3u8";
let $as5 = 24;
let $as6 = "session";
let $as7 = "login";
let $as8 = "register";
let $as9 = 5 * 60 * 1e3;
let $as10 = /^[A-Za-z0-9_-]{1,128}$/;
let $as11 = null;
let $as12 = "\u9752\u7A7A\u9700\u8981\u767B\u5F55\u540E\u624D\u80FD\u64AD\u653E\uFF0C\u8BF7\u5728\u672C\u5267\u8BE6\u60C5\u9875\u70B9\u300C\u767B\u5F55\u9752\u7A7A\u300D";
let $as13 = "\u9752\u7A7A\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u5728\u672C\u5267\u8BE6\u60C5\u9875\u91CD\u65B0\u767B\u5F55";
let $as14 = [{
  id: "1",
  name: "TV\u756A\u5267"
}, {
  id: "2",
  name: "\u5267\u573A\u52A8\u753B"
}, {
  id: "5",
  name: "\u7279\u6444\u5267\u573A"
}, {
  id: "7",
  name: "\u56FD\u6F2B"
}];
function loginError(message) {
  let $as15 = new Error(message);
  $as15.loginRequired = true;
  return $as15;
}
function apiError(code, message) {
  let $as16 = new Error("\u9752\u7A7A\u6B21\u5143\u63A5\u53E3\u9519\u8BEF\uFF1A" + message);
  $as16.apiCode = code;
  $as16.apiMessage = message;
  return $as16;
}
function accountError(code, message) {
  let $as17 = new Error(message);
  $as17.sourceCode = code;
  return $as17;
}
function truncate(text2, limit) {
  let $as18 = text2.trim();
  let $as19 = Array.from($as18);
  return $as19.length <= limit ? $as18 : $as19.slice(0, limit).join("") + "...";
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
    for (let $as20 of value) {
      let $as21 = text($as20);
      if ($as21 !== "") {
        return $as21;
      }
    }
  } else if (isRecord(value)) {
    for (let $as22 of ["url", "src", "cover", "image", "pic"]) {
      let $as23 = text(value[$as22]);
      if ($as23 !== "") {
        return $as23;
      }
    }
  }
  return "";
}
function mapString(row, ...keys) {
  if (!isRecord(row)) {
    return "";
  }
  for (let $as24 of keys) {
    let $as25 = row[$as24];
    if (typeof $as25 === "string") {
      if ($as25.trim() !== "") {
        return $as25.trim();
      }
    } else if (typeof $as25 === "boolean" || typeof $as25 === "number") {
      return String($as25);
    }
  }
  return "";
}
function mapStringList(row, ...keys) {
  let $as26 = [];
  let $as27 = value => {
    value = value.trim();
    if (value !== "" && !$as26.includes(value)) {
      $as26.push(value);
    }
  };
  for (let $as28 of keys) {
    let $as29 = row[$as28];
    if (typeof $as29 === "string") {
      $as29.split(/[,/，、]/).forEach($as27);
    } else if (Array.isArray($as29)) {
      for (let $as30 of $as29) {
        if (isRecord($as30)) {
          $as27(mapString($as30, "name", "title", "label", "tag"));
        } else {
          $as27(String($as30));
        }
      }
    }
  }
  return $as26;
}
function wholeNumber(value) {
  let $as31 = text(value);
  return /^[+-]?\d+$/.test($as31) ? parseInt($as31, 10) : NaN;
}
function numericId(value) {
  let $as32 = String(value).trim();
  return $as32.length <= 64 && /^[+-]?\d+$/.test($as32) && parseInt($as32, 10) > 0;
}
function validCategory(category) {
  if (category === "") {
    return true;
  }
  return category.length <= 128 && !/[|/\\\x00\r\n]/.test(category) && $as14.some(entry => entry.id === category);
}
function httpUrl(raw) {
  let $as33;
  try {
    $as33 = host.parseUrl(raw);
  } catch ($as35) {
    return null;
  }
  let $as34 = $as33.scheme === "https" || $as33.scheme === "http";
  return $as34 && $as33.hostname !== "" && !$as33.userInfo ? $as33 : null;
}
function coverAddress(value) {
  if (Array.isArray(value)) {
    for (let $as38 of value) {
      let $as39 = coverAddress($as38);
      if ($as39 !== "") {
        return $as39;
      }
    }
    return "";
  }
  if (isRecord(value)) {
    for (let $as40 of ["url", "contentUrl", "thumbnailUrl"]) {
      let $as41 = coverAddress(value[$as40]);
      if ($as41 !== "") {
        return $as41;
      }
    }
    return "";
  }
  if (typeof value !== "string" || value.trim() === "") {
    return "";
  }
  let $as36 = value.trim();
  if ($as36.startsWith("//")) {
    $as36 = "https:" + $as36;
  } else if ($as36.startsWith("/")) {
    $as36 = $as0 + $as36;
  } else if (!/^[a-z][a-z0-9+.-]*:/i.test($as36)) {
    $as36 = $as0 + "/" + $as36;
  }
  let $as37 = httpUrl($as36);
  return $as37 ? $as37.href : "";
}
function firstValue(row, ...keys) {
  for (let $as42 of keys) {
    if ($as42 in row && text(row[$as42]) !== "") {
      return row[$as42];
    }
  }
  return null;
}
function leadingYear(value) {
  let $as43 = value.trim().slice(0, 4);
  if (!/^\d{4}$/.test($as43)) {
    return "";
  }
  let $as44 = parseInt($as43, 10);
  return $as44 >= 1900 && $as44 <= 2200 ? $as43 : "";
}
function queryString(values) {
  return Object.keys(values).sort().map(key => encodeURIComponent(key) + "=" + encodeURIComponent(values[key]).replace(/%20/g, "+")).join("&");
}
function call(method, route, query, body, bearer, limit) {
  let $as45 = $as1 + route;
  if (query && Object.keys(query).length > 0) {
    $as45 += "?" + queryString(query);
  }
  let $as46 = {
    "User-Agent": $as2,
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Referer: $as0 + "/",
    Origin: $as0
  };
  let $as47 = {
    method,
    url: $as45,
    headers: $as46,
    limit: limit || 4 << 20,
    timeoutMs: 15e3,
    acceptStatus: [400, 401, 403, 409]
  };
  if (body !== null && body !== void 0) {
    $as47.body = JSON.stringify(body);
    $as46["Content-Type"] = "application/json";
  }
  if (bearer) {
    $as46.Authorization = "Bearer " + bearer;
  }
  let $as48 = host.fetch($as47);
  let $as49;
  try {
    $as49 = JSON.parse($as48.body);
  } catch ($as50) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u65E0\u6548");
  }
  if (isRecord($as49)) {
    let $as51 = text($as49.code);
    if ($as51 !== "" && $as51 !== "200") {
      throw apiError($as51, truncate(mapString($as49, "message", "msg") || "\u4E0A\u6E38\u8FD4\u56DE\u9519\u8BEF\u7801 " + $as51, 120));
    }
    if ($as48.status >= 400) {
      let $as52 = String($as48.status);
      throw apiError($as52, truncate(mapString($as49, "message", "msg") || "\u4E0A\u6E38\u8FD4\u56DE\u9519\u8BEF\u7801 " + $as52, 120));
    }
  } else if ($as48.status >= 400) {
    let $as53 = String($as48.status);
    throw apiError($as53, "\u4E0A\u6E38\u8FD4\u56DE\u9519\u8BEF\u7801 " + $as53);
  }
  return $as49;
}
function payloadOf(value) {
  return isRecord(value) && "data" in value ? value.data : value;
}
function recordList(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }
  if (isRecord(payload)) {
    for (let $as54 of ["records", "list", "items", "rows"]) {
      if (Array.isArray(payload[$as54])) {
        return payload[$as54];
      }
    }
  }
  return null;
}
function dramaFromRow(row) {
  if (!isRecord(row)) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u7684\u5267\u96C6\u4FE1\u606F\u4E0D\u5B8C\u6574");
  }
  let $as55 = mapString(row, "id", "videoId");
  let $as56 = mapString(row, "title", "name", "videoTitle");
  if (!numericId($as55) || $as56 === "") {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u7684\u5267\u96C6\u4FE1\u606F\u4E0D\u5B8C\u6574");
  }
  let $as57 = truncate(mapString(row, "summary", "description", "intro", "desc"), 12e3);
  let $as58 = coverAddress(firstValue(row, "cover", "coverLarge", "coverSmall", "coverThumb", "backgroundImage"));
  let $as59 = 0;
  for (let $as65 of ["episodeCount", "totalEpisode", "episodes", "total"]) {
    let $as66 = wholeNumber(row[$as65]);
    if ($as66 > $as59 && $as66 <= 1e5) {
      $as59 = $as66;
    }
  }
  let $as60 = mapString(row, "categoryName", "category");
  let $as61 = [];
  let $as62 = value => {
    value = value.trim();
    if (value !== "" && !$as61.includes(value) && Array.from(value).length <= 48 && $as61.length < 16) {
      $as61.push(value);
    }
  };
  mapStringList(row, "tags", "tagList", "categoryTags").forEach($as62);
  $as62(truncate(mapString(row, "alias"), 48));
  $as62(truncate(mapString(row, "area"), 48));
  let $as63 = leadingYear(mapString(row, "year", "publishDate"));
  if ($as63 !== "") {
    $as62($as63 + "\u5E74");
  }
  let $as64 = mapString(row, "actors", "actor");
  if ($as64 !== "") {
    $as62("\u58F0\u4F18 " + truncate($as64, 32));
  }
  return {
    id: host.dramaId($as55),
    source: host.source,
    sourceId: $as55,
    title: truncate($as56, 256),
    name: truncate($as56, 256),
    desc: $as57,
    intro: $as57,
    cover: $as58,
    coverUrl: $as58,
    totalEpisode: $as59,
    episodeCount: $as59,
    category: $as60 || "\u756A\u5267",
    channelName: $as3,
    tags: $as61,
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
  let $as67 = {
    page: String(pageNumber),
    size: String($as5)
  };
  let $as68 = "/video";
  if (query !== "") {
    $as68 = "/video/search";
    $as67.keyword = query;
  } else if (category !== "") {
    $as67.categoryId = category;
  }
  let $as69 = payloadOf(call("GET", $as68, $as67, null, "", 4 << 20));
  let $as70 = recordList($as69);
  if (!$as70 || $as70.length > 500) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u76EE\u5F55\u6570\u636E\u683C\u5F0F\u65E0\u6548");
  }
  let $as71 = $as70.length >= $as5;
  if (isRecord($as69)) {
    let $as73 = wholeNumber($as69.total);
    if ($as73 >= 0 && $as73 <= 1e8) {
      $as71 = pageNumber * $as5 < $as73;
    }
  }
  if ($as71 && $as70.length === 0) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u672A\u8FD4\u56DE\u5E94\u6709\u7684\u76EE\u5F55\u9875\uFF0C\u8BF7\u91CD\u8BD5");
  }
  let $as72 = $as70.map(dramaFromRow);
  if (new Set($as72.map(drama => drama.id)).size !== $as72.length) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u76EE\u5F55\u5305\u542B\u91CD\u590D\u5267\u96C6\uFF0C\u8BF7\u91CD\u8BD5");
  }
  return {
    items: $as72,
    hasMore: $as71
  };
}
function base64UrlText(encoded) {
  let $as74 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  let $as75 = 0;
  let $as76 = 0;
  let $as77 = "";
  for (let $as78 of encoded) {
    let $as79 = $as74.indexOf($as78);
    if ($as79 < 0) {
      throw new Error("invalid base64url");
    }
    $as75 = $as75 << 6 | $as79;
    $as76 += 6;
    if ($as76 >= 8) {
      $as76 -= 8;
      $as77 += "%" + ($as75 >> $as76 & 255).toString(16).padStart(2, "0");
    }
  }
  return decodeURIComponent($as77);
}
function tokenExpiryMs(token) {
  let $as80 = String(token || "").split(".");
  if (token.length > 4096 || $as80.length !== 3 || $as80[2] === "") {
    return 0;
  }
  try {
    let $as81 = JSON.parse(base64UrlText($as80[1]));
    return typeof $as81.exp === "number" && $as81.exp > 0 ? $as81.exp * 1e3 : 0;
  } catch ($as82) {
    return 0;
  }
}
function loadSession() {
  let $as83 = {
    version: 1,
    accessToken: "",
    refreshToken: "",
    name: ""
  };
  let $as84 = host.loadState($as6);
  if ($as84 === "" || $as84.length > 32 * 1024) {
    return $as83;
  }
  let $as85;
  try {
    $as85 = JSON.parse($as84);
  } catch ($as87) {
    return $as83;
  }
  let $as86 = isRecord($as85) && $as85.version === 1 && tokenExpiryMs($as85.accessToken) > 0 && Date.now() < tokenExpiryMs($as85.refreshToken);
  return $as86 ? $as85 : $as83;
}
function saveSession(session) {
  host.saveState($as6, session.refreshToken ? JSON.stringify(session) : "");
}
function sessionFromLogin(value, name) {
  let $as88 = payloadOf(value);
  let $as89 = mapString($as88, "token");
  let $as90 = mapString($as88, "refreshToken");
  if (tokenExpiryMs($as89) === 0 || tokenExpiryMs($as90) === 0) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u672A\u8FD4\u56DE\u6709\u6548\u7684\u767B\u5F55\u51ED\u8BC1");
  }
  if (isRecord($as88.user)) {
    name = mapString($as88.user, "displayName", "username") || name;
  }
  return {
    version: 1,
    accessToken: $as89,
    refreshToken: $as90,
    name: truncate(name, 64)
  };
}
function refresh(session) {
  let $as91;
  try {
    $as91 = call("POST", "/auth/refresh", null, {}, session.refreshToken, 256 << 10);
  } catch ($as93) {
    if ($as93.apiCode === "401" || $as93.apiCode === "403") {
      saveSession({
        refreshToken: ""
      });
      throw loginError($as13);
    }
    throw $as93;
  }
  let $as92 = sessionFromLogin($as91, session.name);
  saveSession($as92);
  return $as92.accessToken;
}
function accessToken() {
  return host.exclusive(() => {
    let $as94 = loadSession();
    if ($as94.refreshToken === "") {
      return "";
    }
    return tokenExpiryMs($as94.accessToken) - Date.now() > $as9 ? $as94.accessToken : refresh($as94);
  });
}
function renew(rejected) {
  return host.exclusive(() => {
    let $as95 = loadSession();
    if ($as95.refreshToken === "") {
      throw loginError($as13);
    }
    return $as95.accessToken !== rejected ? $as95.accessToken : refresh($as95);
  });
}
function accountStatus() {
  let $as96 = host.exclusive(loadSession);
  return {
    loggedIn: $as96.refreshToken !== "",
    name: $as96.name,
    captcha: "slider",
    guest: true,
    registerUrl: $as0 + "/"
  };
}
function captcha(scene) {
  let $as97 = scene === $as8 ? $as8 : $as7;
  let $as98 = payloadOf(call("POST", "/auth/behavior-captcha/generate", {
    scene: $as97
  }, {}, "", 2 << 20));
  let $as99 = mapString($as98, "type");
  if ($as99 !== "SLIDER") {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u4E86\u6682\u4E0D\u652F\u6301\u7684\u9A8C\u8BC1\u65B9\u5F0F\uFF08" + truncate($as99, 32) + "\uFF09\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
  }
  let $as100 = key => {
    let $as103 = wholeNumber($as98[key]);
    return $as103 > 0 && $as103 <= 4e3 ? $as103 : 0;
  };
  let $as101 = {
    id: mapString($as98, "id"),
    backgroundImage: mapString($as98, "backgroundImage"),
    templateImage: mapString($as98, "templateImage"),
    backgroundWidth: $as100("backgroundImageWidth"),
    backgroundHeight: $as100("backgroundImageHeight"),
    templateWidth: $as100("templateImageWidth"),
    templateHeight: $as100("templateImageHeight")
  };
  let $as102 = $as10.test($as101.id) && $as101.backgroundImage.startsWith("data:image/") && $as101.templateImage.startsWith("data:image/") && $as101.backgroundWidth > 0 && $as101.backgroundHeight > 0 && $as101.templateWidth > 0 && $as101.templateHeight > 0;
  if (!$as102) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u9A8C\u8BC1\u7801\u6570\u636E\u65E0\u6548\uFF0C\u8BF7\u91CD\u8BD5");
  }
  return $as101;
}
function validTrack(track) {
  let $as104 = value => Number.isInteger(value) && value > 0 && value <= 4e3;
  if (!isRecord(track) || !Array.isArray(track.trackList)) {
    return false;
  }
  let $as105 = $as104(track.bgImageWidth) && $as104(track.bgImageHeight) && $as104(track.templateImageWidth) && $as104(track.templateImageHeight);
  if (!$as105 || !(track.startTime > 0) || !(track.stopTime >= track.startTime) || track.trackList.length < 2 || track.trackList.length > 5e3) {
    return false;
  }
  return track.trackList.every(point => isRecord(point) && ["down", "move", "up"].includes(point.type) && point.t >= 0);
}
function verifiedCaptcha(input, scene) {
  if (!$as10.test(String(input.captchaId || "")) || !validTrack(input.track)) {
    throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u6570\u636E\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
  }
  let $as106;
  try {
    $as106 = call("POST", "/auth/behavior-captcha/verify", {
      scene
    }, {
      id: input.captchaId,
      data: input.track
    }, "", 64 << 10);
  } catch ($as108) {
    if ($as108.apiCode) {
      throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
    }
    throw $as108;
  }
  let $as107 = mapString(payloadOf($as106), "token");
  if ($as107 === "" || $as107.length > 4096) {
    throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
  }
  return $as107;
}
function login(input) {
  let $as109 = String(input.identifier || "").trim();
  let $as110 = String(input.password || "");
  if ($as109 === "" || $as109.length > 128) {
    throw accountError("ACCOUNT_INPUT", "\u8BF7\u8F93\u5165\u9752\u7A7A\u6B21\u5143\u7528\u6237\u540D\u6216\u90AE\u7BB1");
  }
  if ($as110 === "" || $as110.length > 128) {
    throw accountError("ACCOUNT_INPUT", "\u8BF7\u8F93\u5165\u9752\u7A7A\u6B21\u5143\u5BC6\u7801");
  }
  let $as111 = verifiedCaptcha(input, $as7);
  let $as112, $as113;
  try {
    $as112 = call("POST", "/auth/login", null, {
      identifier: $as109,
      password: $as110,
      captchaToken: $as111
    }, "", 256 << 10);
    $as113 = sessionFromLogin($as112, $as109);
  } catch ($as114) {
    if ($as114 && $as114.apiCode === "401" || $as114 && $as114.apiCode === "403") {
      throw accountError("ACCOUNT_DENIED", "\u8D26\u53F7\u6216\u5BC6\u7801\u4E0D\u6B63\u786E\uFF0C\u8BF7\u6838\u5BF9\u540E\u91CD\u8BD5");
    }
    let $as115 = $as114 && $as114.apiCode ? String($as114.apiCode) : "";
    let $as116 = $as114 && $as114.apiMessage ? String($as114.apiMessage) : "";
    if ($as115 === "429" || /频繁|过快|稍后|rate|limit/i.test($as116)) {
      throw accountError("ACCOUNT_FAILED", "\u64CD\u4F5C\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5");
    }
    if (/验证码|验证|captcha|token/i.test($as116.toLowerCase())) {
      throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
    }
    if (/邮箱|email/i.test($as116)) {
      throw accountError("ACCOUNT_EMAIL_VERIFY", "\u8BE5\u8D26\u53F7\u9700\u8981\u90AE\u7BB1\u9A8C\u8BC1\uFF0C\u8BF7\u524D\u5F80\u9752\u7A7A\u5B98\u7F51\u5B8C\u6210");
    }
    throw accountError("ACCOUNT_FAILED", "\u767B\u5F55\u672A\u5B8C\u6210\uFF0C\u8BF7\u6838\u5BF9\u8D26\u53F7\u5BC6\u7801\u4E0E\u5B89\u5168\u9A8C\u8BC1\u540E\u91CD\u8BD5");
  }
  host.exclusive(() => saveSession($as113));
  return {
    loggedIn: true,
    name: $as113.name
  };
}
function registerStageOne(input) {
  let $as117 = String(input.identifier || input.username || "").trim();
  let $as118 = String(input.email || "").trim().toLowerCase() || $as117 + "@qq.com";
  let $as119 = String(input.password || "");
  let $as120 = String(input.confirmPassword || "");
  if (!/^[A-Za-z0-9_.-]{3,50}$/.test($as117)) {
    throw accountError("ACCOUNT_USERNAME", "\u6E38\u5BA2\u8D26\u53F7\u6807\u8BC6\u9700\u4E3A 3\u201350 \u4F4D\u5B57\u6BCD\u3001\u6570\u5B57\u6216 _.-");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($as118)) {
    throw accountError("ACCOUNT_EMAIL", "\u8BF7\u8F93\u5165\u6709\u6548\u7684\u90AE\u7BB1\u5730\u5740");
  }
  if ($as119.length < 6 || $as119.length > 100 || !/[A-Za-z]/.test($as119) || !/\d/.test($as119)) {
    throw accountError("ACCOUNT_PASSWORD", "\u5BC6\u7801\u9700\u81F3\u5C11 6 \u4F4D\uFF0C\u4E14\u5305\u542B\u5B57\u6BCD\u548C\u6570\u5B57");
  }
  if ($as120 !== "" && $as120 !== $as119) {
    throw accountError("ACCOUNT_PASSWORD", "\u4E24\u6B21\u8F93\u5165\u7684\u5BC6\u7801\u4E0D\u4E00\u81F4");
  }
  let $as121 = verifiedCaptcha(input, $as8);
  try {
    call("POST", "/auth/send-verification-code", null, {
      email: $as118,
      captchaToken: $as121
    }, "", 256 << 10);
  } catch ($as124) {
    let $as125 = String($as124.apiMessage || "");
    if (/频繁|过快|稍后|rate|limit/i.test($as125)) throw accountError("ACCOUNT_FAILED", "\u9A8C\u8BC1\u7801\u53D1\u9001\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5");
    if (/域名|domain|不支持|not support/i.test($as125.toLowerCase())) throw accountError("ACCOUNT_EMAIL", "\u8BE5\u90AE\u7BB1\u57DF\u540D\u672A\u88AB\u63A5\u53D7\uFF0C\u8BF7\u4F7F\u7528 qq.com \u6216 163.com \u90AE\u7BB1");
    if (/验证码|验证|captcha|token/i.test($as125.toLowerCase())) throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
    throw accountError("ACCOUNT_FAILED", "\u9A8C\u8BC1\u7801\u53D1\u9001\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
  }
  let $as122 = String(input.nickname || "").trim();
  let $as123 = String(input.invitationCode || "").trim();
  $as11 = {
    identifier: $as117,
    email: $as118,
    password: $as119,
    nickName: $as122,
    invitationCode: $as123,
    captchaToken: $as121
  };
  return {
    needEmailCode: true,
    email: $as118
  };
}
function registerStageTwo(input) {
  let $as126 = String(input.emailVerificationCode || input.otp || input.captchaText || "").trim();
  if (!/^\d{1,12}$/.test($as126)) {
    throw accountError("ACCOUNT_EMAIL_CODE", "\u8BF7\u8F93\u5165\u6536\u5230\u7684\u90AE\u7BB1\u9A8C\u8BC1\u7801");
  }
  let $as127 = $as11;
  if (!$as127) {
    throw accountError("ACCOUNT_CAPTCHA", "\u9A8C\u8BC1\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757\u540E\u518D\u8BD5");
  }
  let $as128;
  try {
    let $as130 = {
      username: $as127.identifier,
      email: $as127.email,
      password: $as127.password,
      confirmPassword: $as127.password,
      emailVerificationCode: $as126,
      captchaToken: $as127.captchaToken
    };
    if ($as127.nickName) $as130.nickname = $as127.nickName;
    if ($as127.invitationCode) $as130.invitationCode = $as127.invitationCode;
    $as128 = call("POST", "/auth/register", null, $as130, "", 256 << 10);
  } catch ($as131) {
    let $as132 = String($as131.apiMessage || "");
    if (/已存在|已注册|重复|exist|registered/i.test($as132)) throw accountError("ACCOUNT_EXISTS", "\u8BE5\u8D26\u53F7\u5DF2\u6CE8\u518C\uFF0C\u8BF7\u76F4\u63A5\u767B\u5F55");
    if (/验证码.*(错误|过期|不正确|无效)|(错误|过期|不正确|无效).*验证码|otp.*(invalid|expired|wrong)/i.test($as132)) {
      throw accountError("ACCOUNT_EMAIL_CODE", "\u90AE\u7BB1\u9A8C\u8BC1\u7801\u9519\u8BEF\u6216\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u83B7\u53D6");
    }
    if (/邮箱.*(域名|不被|未)|email.*(domain|invalid)/i.test($as132)) throw accountError("ACCOUNT_EMAIL", "\u90AE\u7BB1\u672A\u88AB\u63A5\u53D7\uFF0C\u8BF7\u66F4\u6362\u90AE\u7BB1\u540E\u91CD\u8BD5");
    if (/用户名|昵称|username|nickname/i.test($as132)) throw accountError("ACCOUNT_USERNAME", "\u6807\u8BC6\u672A\u88AB\u63A5\u53D7\uFF0C\u8BF7\u66F4\u6362\u540E\u91CD\u8BD5");
    if (/验证码|验证/.test($as132)) throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
    throw accountError("ACCOUNT_FAILED", "\u6CE8\u518C\u672A\u5B8C\u6210\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u6216\u524D\u5F80\u9752\u7A7A\u5B98\u7F51\u6CE8\u518C");
  }
  $as11 = null;
  let $as129 = payloadOf($as128);
  if (isRecord($as129) && tokenExpiryMs(mapString($as129, "token")) > 0 && tokenExpiryMs(mapString($as129, "refreshToken")) > 0) {
    let $as133 = sessionFromLogin($as128, $as127.identifier);
    host.exclusive(() => saveSession($as133));
    return {
      registered: true,
      loggedIn: true,
      name: $as133.name
    };
  }
  return {
    registered: true,
    loggedIn: false,
    name: $as127.identifier
  };
}
function register(input) {
  let $as134 = String(input.emailVerificationCode || input.otp || input.captchaText || "").trim();
  return $as134 ? registerStageTwo(input) : registerStageOne(input);
}
function logout() {
  let $as135 = host.exclusive(() => {
    let $as136 = loadSession();
    saveSession({
      refreshToken: ""
    });
    return $as136.accessToken;
  });
  if ($as135 !== "") {
    try {
      call("POST", "/auth/logout", null, {}, $as135, 64 << 10);
    } catch ($as137) {
      host.log("\u9000\u51FA\u767B\u5F55\u8BF7\u6C42\u5931\u8D25\uFF1A" + $as137.message);
    }
  }
  return {
    loggedIn: false,
    name: ""
  };
}
function play(episodeId, token) {
  let $as138 = "/video/episode/" + encodeURIComponent(episodeId) + "/play";
  let $as139 = payloadOf(call("GET", $as138, {
    lineCode: $as4
  }, null, token, 64 << 10));
  return isRecord($as139) ? $as139 : {};
}
function loginRejected(row) {
  return row.canPlay === false && mapString(row, "message").includes("\u767B\u5F55");
}
module.exports = {
  validCategory,
  categories() {
    return $as14;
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
    let $as140 = payloadOf(call("GET", "/video/" + encodeURIComponent(sourceId), null, null, "", 8 << 20));
    if (!isRecord($as140)) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u8BE6\u60C5\u6570\u636E\u683C\u5F0F\u65E0\u6548");
    }
    let $as141 = dramaFromRow($as140);
    if ($as141.sourceId !== sourceId) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u8BE6\u60C5\u4E0E\u8BF7\u6C42\u5267\u96C6\u4E0D\u7B26");
    }
    if (!Array.isArray($as140.episodes) || $as140.episodes.length > 1e4) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
    }
    let $as142 = [];
    let $as143 = /* @__PURE__ */new Set();
    let $as144 = /* @__PURE__ */new Set();
    $as140.episodes.forEach((episode, index) => {
      if (!isRecord(episode) || episode.enabled === false) {
        return;
      }
      let $as145 = mapString(episode, "episodeId", "id");
      if (!numericId($as145) || $as143.has($as145)) {
        throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6\u76EE\u5F55\u5305\u542B\u65E0\u6548\u6216\u91CD\u590D\u5206\u96C6");
      }
      let $as146 = wholeNumber(episode.episodeOrder);
      let $as147 = $as146 > 0 && $as146 <= 1e5 ? $as146 : index + 1;
      if ($as144.has($as147)) {
        throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6\u7F16\u53F7\u91CD\u590D\uFF0C\u8BF7\u5237\u65B0\u76EE\u5F55");
      }
      $as143.add($as145);
      $as144.add($as147);
      let $as148 = mapString(episode, "episodeLabel", "title", "displayTitle") || "\u7B2C " + $as147 + " \u96C6";
      $as142.push({
        id: host.chapterId(sourceId, $as145),
        source: host.source,
        title: truncate($as148, 128),
        currentEpisode: $as147,
        videoUrl: "sorani-play://" + encodeURIComponent($as145),
        referer: $as0 + "/"
      });
    });
    $as142.sort((left, right) => left.currentEpisode - right.currentEpisode);
    return {
      drama: $as141,
      chapters: $as142
    };
  },
  resolveMedia(task) {
    let $as149 = host.source + ":";
    let $as150 = task.dramaId.startsWith($as149) ? task.dramaId.slice($as149.length).trim() : "";
    let $as151 = host.chapterId($as150, "");
    if (!numericId($as150) || !task.chapter.id.startsWith($as151)) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as152 = task.chapter.id.slice($as151.length);
    if (!numericId($as152)) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6 ID \u65E0\u6548");
    }
    let $as153 = accessToken();
    let $as154 = play($as152, $as153);
    if ($as153 !== "" && loginRejected($as154)) {
      $as153 = renew($as153);
      $as154 = play($as152, $as153);
    }
    if ($as154.canPlay === false) {
      if (loginRejected($as154)) {
        throw loginError($as153 === "" ? $as12 : $as13);
      }
      let $as161 = mapString($as154, "message");
      throw new Error($as161 !== "" ? "\u9752\u7A7A\u6B21\u5143\uFF1A" + truncate($as161, 120) : "\u9752\u7A7A\u6B21\u5143\u8BE5\u5206\u96C6\u6682\u4E0D\u53EF\u64AD\u653E");
    }
    let $as155 = $as154.hls;
    let $as156 = mapString($as154, "playUrl", "url");
    let $as157 = false;
    if ($as156 === "" && typeof $as155 === "string" && $as155.trim() !== "") {
      $as156 = $as155.trim();
      $as157 = true;
    }
    if ($as156 === "") {
      let $as162 = mapString($as154, "advertisingIncompleteMessage");
      throw new Error($as162 !== "" ? "\u9752\u7A7A\u6B21\u5143\uFF1A" + truncate($as162, 120) : "\u9752\u7A7A\u6B21\u5143\u8BE5\u5206\u96C6\u6682\u65E0\u53EF\u7528\u64AD\u653E\u5730\u5740\uFF08\u7EBF\u8DEF " + $as4 + "\uFF09");
    }
    let $as158 = httpUrl($as156);
    if (!$as158) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u64AD\u653E\u5730\u5740\u65E0\u6548");
    }
    let $as159 = {
      url: $as156,
      referer: $as0 + "/"
    };
    let $as160 = $as155 === true || $as157 || /\.(m3u8|hls)$/i.test($as158.path);
    if ($as160) {
      let $as163;
      try {
        $as163 = host.fetchPlaylist({
          url: $as159.url,
          referer: $as159.referer
        });
      } catch ($as164) {
        throw new Error("\u83B7\u53D6\u9752\u7A7A\u6B21\u5143\u64AD\u653E\u5217\u8868\u5931\u8D25\uFF1A" + $as164.message);
      }
      if (!$as163.playlist.replace(/^﻿/, "").trim().startsWith("#EXTM3U")) {
        throw new Error("\u9752\u7A7A\u6B21\u5143\u672A\u8FD4\u56DE\u6709\u6548 M3U8\uFF0C\u94FE\u63A5\u53EF\u80FD\u5DF2\u5931\u6548");
      }
      $as159.playlist = $as163.playlist;
      $as159.url = $as163.url;
      $as159.durationMs = $as163.durationMs;
    }
    return $as159;
  },
  account(command, input) {
    switch (command) {
      case "":
        return accountStatus();
      case "captcha":
        return captcha(isRecord(input) && input.scene === $as8 ? $as8 : $as7);
      case "register":
        return register(isRecord(input) ? input : {});
      case "login":
        return login(isRecord(input) ? input : {});
      case "register":
        return register(isRecord(input) ? input : {});
      case "logout":
        return logout();
    }
    throw new Error("\u4E0D\u652F\u6301\u7684\u5E94\u7528\u64CD\u4F5C");
  }
};
