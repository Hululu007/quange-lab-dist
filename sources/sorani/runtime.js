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
let $as10 = "\u9752\u7A7A\u9700\u8981\u767B\u5F55\u540E\u624D\u80FD\u64AD\u653E\uFF0C\u8BF7\u5728\u672C\u5267\u8BE6\u60C5\u9875\u70B9\u300C\u767B\u5F55\u9752\u7A7A\u300D";
let $as11 = "\u9752\u7A7A\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u5728\u672C\u5267\u8BE6\u60C5\u9875\u91CD\u65B0\u767B\u5F55";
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
function accountError(code, message) {
  let $as15 = new Error(message);
  $as15.sourceCode = code;
  return $as15;
}
function truncate(text2, limit) {
  let $as16 = text2.trim();
  let $as17 = Array.from($as16);
  return $as17.length <= limit ? $as16 : $as17.slice(0, limit).join("") + "...";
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
    for (let $as18 of value) {
      let $as19 = text($as18);
      if ($as19 !== "") {
        return $as19;
      }
    }
  } else if (isRecord(value)) {
    for (let $as20 of ["url", "src", "cover", "image", "pic"]) {
      let $as21 = text(value[$as20]);
      if ($as21 !== "") {
        return $as21;
      }
    }
  }
  return "";
}
function mapString(row, ...keys) {
  if (!isRecord(row)) {
    return "";
  }
  for (let $as22 of keys) {
    let $as23 = row[$as22];
    if (typeof $as23 === "string") {
      if ($as23.trim() !== "") {
        return $as23.trim();
      }
    } else if (typeof $as23 === "boolean" || typeof $as23 === "number") {
      return String($as23);
    }
  }
  return "";
}
function mapStringList(row, ...keys) {
  let $as24 = [];
  let $as25 = value => {
    value = value.trim();
    if (value !== "" && !$as24.includes(value)) {
      $as24.push(value);
    }
  };
  for (let $as26 of keys) {
    let $as27 = row[$as26];
    if (typeof $as27 === "string") {
      $as27.split(/[,/，、]/).forEach($as25);
    } else if (Array.isArray($as27)) {
      for (let $as28 of $as27) {
        if (isRecord($as28)) {
          $as25(mapString($as28, "name", "title", "label", "tag"));
        } else {
          $as25(String($as28));
        }
      }
    }
  }
  return $as24;
}
function wholeNumber(value) {
  let $as29 = text(value);
  return /^[+-]?\d+$/.test($as29) ? parseInt($as29, 10) : NaN;
}
function numericId(value) {
  let $as30 = String(value).trim();
  return $as30.length <= 64 && /^[+-]?\d+$/.test($as30) && parseInt($as30, 10) > 0;
}
function validCategory(category) {
  if (category === "") {
    return true;
  }
  return category.length <= 128 && !/[|/\\\x00\r\n]/.test(category) && $as12.some(entry => entry.id === category);
}
function httpUrl(raw) {
  let $as31;
  try {
    $as31 = host.parseUrl(raw);
  } catch ($as33) {
    return null;
  }
  let $as32 = $as31.scheme === "https" || $as31.scheme === "http";
  return $as32 && $as31.hostname !== "" && !$as31.userInfo ? $as31 : null;
}
function coverAddress(value) {
  if (Array.isArray(value)) {
    for (let $as36 of value) {
      let $as37 = coverAddress($as36);
      if ($as37 !== "") {
        return $as37;
      }
    }
    return "";
  }
  if (isRecord(value)) {
    for (let $as38 of ["url", "contentUrl", "thumbnailUrl"]) {
      let $as39 = coverAddress(value[$as38]);
      if ($as39 !== "") {
        return $as39;
      }
    }
    return "";
  }
  if (typeof value !== "string" || value.trim() === "") {
    return "";
  }
  let $as34 = value.trim();
  if ($as34.startsWith("//")) {
    $as34 = "https:" + $as34;
  } else if ($as34.startsWith("/")) {
    $as34 = $as0 + $as34;
  } else if (!/^[a-z][a-z0-9+.-]*:/i.test($as34)) {
    $as34 = $as0 + "/" + $as34;
  }
  let $as35 = httpUrl($as34);
  return $as35 ? $as35.href : "";
}
function firstValue(row, ...keys) {
  for (let $as40 of keys) {
    if ($as40 in row && text(row[$as40]) !== "") {
      return row[$as40];
    }
  }
  return null;
}
function leadingYear(value) {
  let $as41 = value.trim().slice(0, 4);
  if (!/^\d{4}$/.test($as41)) {
    return "";
  }
  let $as42 = parseInt($as41, 10);
  return $as42 >= 1900 && $as42 <= 2200 ? $as41 : "";
}
function queryString(values) {
  return Object.keys(values).sort().map(key => encodeURIComponent(key) + "=" + encodeURIComponent(values[key]).replace(/%20/g, "+")).join("&");
}
function call(method, route, query, body, bearer, limit) {
  let $as43 = $as1 + route;
  if (query && Object.keys(query).length > 0) {
    $as43 += "?" + queryString(query);
  }
  let $as44 = {
    "User-Agent": $as2,
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Referer: $as0 + "/",
    Origin: $as0
  };
  let $as45 = {
    method,
    url: $as43,
    headers: $as44,
    limit: limit || 4 << 20,
    timeoutMs: 15e3
  };
  if (body !== null && body !== void 0) {
    $as45.body = JSON.stringify(body);
    $as44["Content-Type"] = "application/json";
  }
  if (bearer) {
    $as44.Authorization = "Bearer " + bearer;
  }
  let $as46 = host.fetch($as45);
  let $as47;
  try {
    $as47 = JSON.parse($as46.body);
  } catch ($as48) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u65E0\u6548");
  }
  if (isRecord($as47)) {
    let $as49 = text($as47.code);
    if ($as49 !== "" && $as49 !== "200") {
      throw apiError($as49, truncate(mapString($as47, "message", "msg") || "\u4E0A\u6E38\u8FD4\u56DE\u9519\u8BEF\u7801 " + $as49, 120));
    }
  }
  return $as47;
}
function payloadOf(value) {
  return isRecord(value) && "data" in value ? value.data : value;
}
function recordList(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }
  if (isRecord(payload)) {
    for (let $as50 of ["records", "list", "items", "rows"]) {
      if (Array.isArray(payload[$as50])) {
        return payload[$as50];
      }
    }
  }
  return null;
}
function dramaFromRow(row) {
  if (!isRecord(row)) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u7684\u5267\u96C6\u4FE1\u606F\u4E0D\u5B8C\u6574");
  }
  let $as51 = mapString(row, "id", "videoId");
  let $as52 = mapString(row, "title", "name", "videoTitle");
  if (!numericId($as51) || $as52 === "") {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u7684\u5267\u96C6\u4FE1\u606F\u4E0D\u5B8C\u6574");
  }
  let $as53 = truncate(mapString(row, "summary", "description", "intro", "desc"), 12e3);
  let $as54 = coverAddress(firstValue(row, "cover", "coverLarge", "coverSmall", "coverThumb", "backgroundImage"));
  let $as55 = 0;
  for (let $as61 of ["episodeCount", "totalEpisode", "episodes", "total"]) {
    let $as62 = wholeNumber(row[$as61]);
    if ($as62 > $as55 && $as62 <= 1e5) {
      $as55 = $as62;
    }
  }
  let $as56 = mapString(row, "categoryName", "category");
  let $as57 = [];
  let $as58 = value => {
    value = value.trim();
    if (value !== "" && !$as57.includes(value) && Array.from(value).length <= 48 && $as57.length < 16) {
      $as57.push(value);
    }
  };
  mapStringList(row, "tags", "tagList", "categoryTags").forEach($as58);
  $as58(truncate(mapString(row, "alias"), 48));
  $as58(truncate(mapString(row, "area"), 48));
  let $as59 = leadingYear(mapString(row, "year", "publishDate"));
  if ($as59 !== "") {
    $as58($as59 + "\u5E74");
  }
  let $as60 = mapString(row, "actors", "actor");
  if ($as60 !== "") {
    $as58("\u58F0\u4F18 " + truncate($as60, 32));
  }
  return {
    id: host.dramaId($as51),
    source: host.source,
    sourceId: $as51,
    title: truncate($as52, 256),
    name: truncate($as52, 256),
    desc: $as53,
    intro: $as53,
    cover: $as54,
    coverUrl: $as54,
    totalEpisode: $as55,
    episodeCount: $as55,
    category: $as56 || "\u756A\u5267",
    channelName: $as3,
    tags: $as57,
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
  let $as63 = {
    page: String(pageNumber),
    size: String($as5)
  };
  let $as64 = "/video";
  if (query !== "") {
    $as64 = "/video/search";
    $as63.keyword = query;
  } else if (category !== "") {
    $as63.categoryId = category;
  }
  let $as65 = payloadOf(call("GET", $as64, $as63, null, "", 4 << 20));
  let $as66 = recordList($as65);
  if (!$as66 || $as66.length > 500) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u76EE\u5F55\u6570\u636E\u683C\u5F0F\u65E0\u6548");
  }
  let $as67 = $as66.length >= $as5;
  if (isRecord($as65)) {
    let $as69 = wholeNumber($as65.total);
    if ($as69 >= 0 && $as69 <= 1e8) {
      $as67 = pageNumber * $as5 < $as69;
    }
  }
  if ($as67 && $as66.length === 0) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u672A\u8FD4\u56DE\u5E94\u6709\u7684\u76EE\u5F55\u9875\uFF0C\u8BF7\u91CD\u8BD5");
  }
  let $as68 = $as66.map(dramaFromRow);
  if (new Set($as68.map(drama => drama.id)).size !== $as68.length) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u76EE\u5F55\u5305\u542B\u91CD\u590D\u5267\u96C6\uFF0C\u8BF7\u91CD\u8BD5");
  }
  return {
    items: $as68,
    hasMore: $as67
  };
}
function base64UrlText(encoded) {
  let $as70 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  let $as71 = 0;
  let $as72 = 0;
  let $as73 = "";
  for (let $as74 of encoded) {
    let $as75 = $as70.indexOf($as74);
    if ($as75 < 0) {
      throw new Error("invalid base64url");
    }
    $as71 = $as71 << 6 | $as75;
    $as72 += 6;
    if ($as72 >= 8) {
      $as72 -= 8;
      $as73 += "%" + ($as71 >> $as72 & 255).toString(16).padStart(2, "0");
    }
  }
  return decodeURIComponent($as73);
}
function tokenExpiryMs(token) {
  let $as76 = String(token || "").split(".");
  if (token.length > 4096 || $as76.length !== 3 || $as76[2] === "") {
    return 0;
  }
  try {
    let $as77 = JSON.parse(base64UrlText($as76[1]));
    return typeof $as77.exp === "number" && $as77.exp > 0 ? $as77.exp * 1e3 : 0;
  } catch ($as78) {
    return 0;
  }
}
function loadSession() {
  let $as79 = {
    version: 1,
    accessToken: "",
    refreshToken: "",
    name: ""
  };
  let $as80 = host.loadState($as6);
  if ($as80 === "" || $as80.length > 32 * 1024) {
    return $as79;
  }
  let $as81;
  try {
    $as81 = JSON.parse($as80);
  } catch ($as83) {
    return $as79;
  }
  let $as82 = isRecord($as81) && $as81.version === 1 && tokenExpiryMs($as81.accessToken) > 0 && Date.now() < tokenExpiryMs($as81.refreshToken);
  return $as82 ? $as81 : $as79;
}
function saveSession(session) {
  host.saveState($as6, session.refreshToken ? JSON.stringify(session) : "");
}
function sessionFromLogin(value, name) {
  let $as84 = payloadOf(value);
  let $as85 = mapString($as84, "token");
  let $as86 = mapString($as84, "refreshToken");
  if (tokenExpiryMs($as85) === 0 || tokenExpiryMs($as86) === 0) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u672A\u8FD4\u56DE\u6709\u6548\u7684\u767B\u5F55\u51ED\u8BC1");
  }
  if (isRecord($as84.user)) {
    name = mapString($as84.user, "displayName", "username") || name;
  }
  return {
    version: 1,
    accessToken: $as85,
    refreshToken: $as86,
    name: truncate(name, 64)
  };
}
function refresh(session) {
  let $as87;
  try {
    $as87 = call("POST", "/auth/refresh", null, null, session.refreshToken, 256 << 10);
  } catch ($as89) {
    if ($as89.apiCode === "401" || $as89.apiCode === "403") {
      saveSession({
        refreshToken: ""
      });
      throw loginError($as11);
    }
    throw $as89;
  }
  let $as88 = sessionFromLogin($as87, session.name);
  saveSession($as88);
  return $as88.accessToken;
}
function accessToken() {
  return host.exclusive(() => {
    let $as90 = loadSession();
    if ($as90.refreshToken === "") {
      return "";
    }
    return tokenExpiryMs($as90.accessToken) - Date.now() > $as8 ? $as90.accessToken : refresh($as90);
  });
}
function renew(rejected) {
  return host.exclusive(() => {
    let $as91 = loadSession();
    if ($as91.refreshToken === "") {
      throw loginError($as11);
    }
    return $as91.accessToken !== rejected ? $as91.accessToken : refresh($as91);
  });
}
function accountStatus() {
  let $as92 = host.exclusive(loadSession);
  return {
    loggedIn: $as92.refreshToken !== "",
    name: $as92.name
  };
}
function captcha(scene) {
  let $as93 = scene === "register" ? "register" : $as7;
  let $as94 = payloadOf(call("POST", "/auth/behavior-captcha/generate", {
    scene: $as93
  }, {}, "", 2 << 20));
  let $as95 = mapString($as94, "type");
  if ($as95 !== "SLIDER") {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u4E86\u6682\u4E0D\u652F\u6301\u7684\u9A8C\u8BC1\u65B9\u5F0F\uFF08" + truncate($as95, 32) + "\uFF09\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
  }
  let $as96 = key => {
    let $as99 = wholeNumber($as94[key]);
    return $as99 > 0 && $as99 <= 4e3 ? $as99 : 0;
  };
  let $as97 = {
    id: mapString($as94, "id"),
    backgroundImage: mapString($as94, "backgroundImage"),
    templateImage: mapString($as94, "templateImage"),
    backgroundWidth: $as96("backgroundImageWidth"),
    backgroundHeight: $as96("backgroundImageHeight"),
    templateWidth: $as96("templateImageWidth"),
    templateHeight: $as96("templateImageHeight")
  };
  let $as98 = $as9.test($as97.id) && $as97.backgroundImage.startsWith("data:image/") && $as97.templateImage.startsWith("data:image/") && $as97.backgroundWidth > 0 && $as97.backgroundHeight > 0 && $as97.templateWidth > 0 && $as97.templateHeight > 0;
  if (!$as98) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u9A8C\u8BC1\u7801\u6570\u636E\u65E0\u6548\uFF0C\u8BF7\u91CD\u8BD5");
  }
  return $as97;
}
function validTrack(track) {
  let $as100 = value => Number.isInteger(value) && value > 0 && value <= 4e3;
  if (!isRecord(track) || !Array.isArray(track.trackList)) {
    return false;
  }
  let $as101 = $as100(track.bgImageWidth) && $as100(track.bgImageHeight) && $as100(track.templateImageWidth) && $as100(track.templateImageHeight);
  if (!$as101 || !(track.startTime > 0) || !(track.stopTime >= track.startTime) || track.trackList.length < 2 || track.trackList.length > 5e3) {
    return false;
  }
  return track.trackList.every(point => isRecord(point) && ["down", "move", "up"].includes(point.type) && point.t >= 0);
}
function verifyCaptcha(input, scene) {
  if (!$as9.test(String(input.captchaId || "")) || !validTrack(input.track)) {
    throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u6570\u636E\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
  }
  let $as102 = scene === "register" ? "register" : $as7;
  let $as103;
  try {
    $as103 = call("POST", "/auth/behavior-captcha/verify", {
      scene: $as102
    }, {
      id: input.captchaId,
      data: input.track
    }, "", 64 << 10);
  } catch ($as105) {
    if ($as105.apiCode) {
      throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
    }
    throw $as105;
  }
  let $as104 = mapString(payloadOf($as103), "token");
  if ($as104 === "" || $as104.length > 4096) {
    throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
  }
  return $as104;
}
function login(input) {
  let $as106 = String(input.identifier || "").trim();
  let $as107 = String(input.password || "");
  if ($as106 === "" || $as106.length > 128) {
    throw accountError("ACCOUNT_INPUT", "\u8BF7\u8F93\u5165\u9752\u7A7A\u6B21\u5143\u7528\u6237\u540D\u6216\u90AE\u7BB1");
  }
  if ($as107 === "" || $as107.length > 128) {
    throw accountError("ACCOUNT_INPUT", "\u8BF7\u8F93\u5165\u9752\u7A7A\u6B21\u5143\u5BC6\u7801");
  }
  let $as108 = verifyCaptcha(input, $as7);
  let $as109;
  try {
    $as109 = call("POST", "/auth/login", null, {
      identifier: $as106,
      password: $as107,
      captchaToken: $as108
    }, "", 256 << 10);
  } catch ($as111) {
    if ($as111.apiCode === "401" || $as111.apiCode === "403") {
      throw accountError("ACCOUNT_DENIED", "\u8D26\u53F7\u6216\u5BC6\u7801\u4E0D\u6B63\u786E\uFF0C\u8BF7\u6838\u5BF9\u540E\u91CD\u8BD5");
    }
    let $as112 = String($as111.apiMessage || "");
    if (/验证码|验证/.test($as112)) {
      throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
    }
    if (/邮箱|email/.test($as112.toLowerCase())) {
      throw accountError("ACCOUNT_EMAIL_VERIFY", "\u8BE5\u8D26\u53F7\u9700\u8981\u90AE\u7BB1\u9A8C\u8BC1\uFF0C\u8BF7\u524D\u5F80\u9752\u7A7A\u5B98\u7F51\u5B8C\u6210");
    }
    throw accountError("ACCOUNT_FAILED", "\u767B\u5F55\u672A\u5B8C\u6210\uFF0C\u8BF7\u6838\u5BF9\u8D26\u53F7\u5BC6\u7801\u4E0E\u5B89\u5168\u9A8C\u8BC1\u540E\u91CD\u8BD5");
  }
  let $as110 = sessionFromLogin($as109, $as106);
  host.exclusive(() => saveSession($as110));
  return {
    loggedIn: true,
    name: $as110.name
  };
}
function register(input) {
  let $as113 = String(input.email || "").trim().toLowerCase();
  let $as114 = String(input.username || "").trim();
  let $as115 = String(input.password || "");
  let $as116 = String(input.confirmPassword || "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($as113) || $as113.length > 128) {
    throw accountError("ACCOUNT_EMAIL", "\u8BF7\u8F93\u5165\u6709\u6548\u7684\u90AE\u7BB1\u5730\u5740");
  }
  let $as117 = $as113.slice($as113.lastIndexOf("@") + 1);
  if ($as117 !== "qq.com" && $as117 !== "163.com") {
    throw accountError("ACCOUNT_EMAIL", "\u9752\u7A7A\u6CE8\u518C\u76EE\u524D\u4EC5\u652F\u6301 QQ \u548C 163 \u90AE\u7BB1");
  }
  let $as118 = Array.from($as114).length;
  if ($as118 < 2 || $as118 > 15) {
    throw accountError("ACCOUNT_USERNAME", "\u7528\u6237\u540D\u9700\u4E3A 2\u201315 \u4E2A\u5B57\u7B26");
  }
  if ($as115 !== $as116) {
    throw accountError("ACCOUNT_PASSWORD", "\u4E24\u6B21\u8F93\u5165\u7684\u5BC6\u7801\u4E0D\u4E00\u81F4");
  }
  if ($as115.length < 6 || !/[A-Za-z]/.test($as115) || !/\d/.test($as115) || $as115.length > 128) {
    throw accountError("ACCOUNT_PASSWORD", "\u5BC6\u7801\u9700\u81F3\u5C11 6 \u4F4D\uFF0C\u4E14\u5305\u542B\u5B57\u6BCD\u548C\u6570\u5B57");
  }
  let $as119 = verifyCaptcha(input, "register");
  try {
    call("POST", "/auth/register", null, {
      email: $as113,
      username: $as114,
      password: $as115,
      confirmPassword: $as116,
      captchaToken: $as119
    }, "", 256 << 10);
  } catch ($as120) {
    let $as121 = String($as120.apiMessage || "");
    if (/已存在|已注册|重复|exist|registered/i.test($as121)) {
      throw accountError("ACCOUNT_EXISTS", "\u8BE5\u90AE\u7BB1\u6216\u7528\u6237\u540D\u5DF2\u6CE8\u518C\uFF0C\u8BF7\u76F4\u63A5\u767B\u5F55");
    }
    if (/邮箱|email/.test($as121.toLowerCase())) {
      throw accountError("ACCOUNT_EMAIL", "\u90AE\u7BB1\u672A\u88AB\u63A5\u53D7\uFF0C\u8BF7\u66F4\u6362\u540E\u91CD\u8BD5");
    }
    if (/用户名|昵称|username|nickname/i.test($as121.toLowerCase())) {
      throw accountError("ACCOUNT_USERNAME", "\u7528\u6237\u540D\u672A\u88AB\u63A5\u53D7\uFF0C\u8BF7\u66F4\u6362\u540E\u91CD\u8BD5");
    }
    if (/验证码|验证/.test($as121)) {
      throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
    }
    throw accountError("ACCOUNT_FAILED", "\u6CE8\u518C\u672A\u5B8C\u6210\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u6216\u524D\u5F80\u9752\u7A7A\u5B98\u7F51\u6CE8\u518C");
  }
  return {
    loggedIn: false,
    name: "",
    registered: true
  };
}
function logout() {
  let $as122 = host.exclusive(() => {
    let $as123 = loadSession();
    saveSession({
      refreshToken: ""
    });
    return $as123.accessToken;
  });
  if ($as122 !== "") {
    try {
      call("POST", "/auth/logout", null, null, $as122, 64 << 10);
    } catch ($as124) {
      host.log("\u9000\u51FA\u767B\u5F55\u8BF7\u6C42\u5931\u8D25\uFF1A" + $as124.message);
    }
  }
  return {
    loggedIn: false,
    name: ""
  };
}
function play(episodeId, token) {
  let $as125 = "/video/episode/" + encodeURIComponent(episodeId) + "/play";
  let $as126 = payloadOf(call("GET", $as125, {
    lineCode: $as4
  }, null, token, 64 << 10));
  return isRecord($as126) ? $as126 : {};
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
    let $as127 = payloadOf(call("GET", "/video/" + encodeURIComponent(sourceId), null, null, "", 8 << 20));
    if (!isRecord($as127)) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u8BE6\u60C5\u6570\u636E\u683C\u5F0F\u65E0\u6548");
    }
    let $as128 = dramaFromRow($as127);
    if ($as128.sourceId !== sourceId) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u8BE6\u60C5\u4E0E\u8BF7\u6C42\u5267\u96C6\u4E0D\u7B26");
    }
    if (!Array.isArray($as127.episodes) || $as127.episodes.length > 1e4) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
    }
    let $as129 = [];
    let $as130 = /* @__PURE__ */new Set();
    let $as131 = /* @__PURE__ */new Set();
    $as127.episodes.forEach((episode, index) => {
      if (!isRecord(episode) || episode.enabled === false) {
        return;
      }
      let $as132 = mapString(episode, "episodeId", "id");
      if (!numericId($as132) || $as130.has($as132)) {
        throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6\u76EE\u5F55\u5305\u542B\u65E0\u6548\u6216\u91CD\u590D\u5206\u96C6");
      }
      let $as133 = wholeNumber(episode.episodeOrder);
      let $as134 = $as133 > 0 && $as133 <= 1e5 ? $as133 : index + 1;
      if ($as131.has($as134)) {
        throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6\u7F16\u53F7\u91CD\u590D\uFF0C\u8BF7\u5237\u65B0\u76EE\u5F55");
      }
      $as130.add($as132);
      $as131.add($as134);
      let $as135 = mapString(episode, "episodeLabel", "title", "displayTitle") || "\u7B2C " + $as134 + " \u96C6";
      $as129.push({
        id: host.chapterId(sourceId, $as132),
        source: host.source,
        title: truncate($as135, 128),
        currentEpisode: $as134,
        videoUrl: "sorani-play://" + encodeURIComponent($as132),
        referer: $as0 + "/"
      });
    });
    $as129.sort((left, right) => left.currentEpisode - right.currentEpisode);
    return {
      drama: $as128,
      chapters: $as129
    };
  },
  resolveMedia(task) {
    let $as136 = host.source + ":";
    let $as137 = task.dramaId.startsWith($as136) ? task.dramaId.slice($as136.length).trim() : "";
    let $as138 = host.chapterId($as137, "");
    if (!numericId($as137) || !task.chapter.id.startsWith($as138)) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as139 = task.chapter.id.slice($as138.length);
    if (!numericId($as139)) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6 ID \u65E0\u6548");
    }
    let $as140 = accessToken();
    let $as141 = play($as139, $as140);
    if ($as140 !== "" && loginRejected($as141)) {
      $as140 = renew($as140);
      $as141 = play($as139, $as140);
    }
    if ($as141.canPlay === false) {
      if (loginRejected($as141)) {
        throw loginError($as140 === "" ? $as10 : $as11);
      }
      let $as145 = mapString($as141, "message");
      throw new Error($as145 !== "" ? "\u9752\u7A7A\u6B21\u5143\uFF1A" + truncate($as145, 120) : "\u9752\u7A7A\u6B21\u5143\u8BE5\u5206\u96C6\u6682\u4E0D\u53EF\u64AD\u653E");
    }
    let $as142 = mapString($as141, "playUrl", "url");
    if ($as142 === "") {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u8BE5\u5206\u96C6\u6682\u65E0\u53EF\u7528\u64AD\u653E\u5730\u5740\uFF08\u7EBF\u8DEF " + $as4 + "\uFF09");
    }
    let $as143 = httpUrl($as142);
    if (!$as143) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u64AD\u653E\u5730\u5740\u65E0\u6548");
    }
    let $as144 = {
      url: $as142,
      referer: $as0 + "/"
    };
    if ($as143.path.toLowerCase().endsWith(".m3u8")) {
      let $as146;
      try {
        $as146 = host.fetchPlaylist({
          url: $as144.url,
          referer: $as144.referer
        });
      } catch ($as147) {
        throw new Error("\u83B7\u53D6\u9752\u7A7A\u6B21\u5143\u64AD\u653E\u5217\u8868\u5931\u8D25\uFF1A" + $as147.message);
      }
      if (!$as146.playlist.replace(/^﻿/, "").trim().startsWith("#EXTM3U")) {
        throw new Error("\u9752\u7A7A\u6B21\u5143\u672A\u8FD4\u56DE\u6709\u6548 M3U8\uFF0C\u94FE\u63A5\u53EF\u80FD\u5DF2\u5931\u6548");
      }
      $as144.playlist = $as146.playlist;
      $as144.url = $as146.url;
      $as144.durationMs = $as146.durationMs;
    }
    return $as144;
  },
  account(command, input) {
    switch (command) {
      case "":
        return accountStatus();
      case "captcha":
        return captcha(isRecord(input) && input.scene === "register" ? "register" : "");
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
