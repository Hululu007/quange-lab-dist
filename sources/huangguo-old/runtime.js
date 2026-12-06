let $as0 = "https://d2pypzndaqisk.cloudfront.net";
let $as1 = "d2pypzndaqisk.cloudfront.net";
let $as2 = "https://dr6skssi3nxbk.cloudfront.net";
let $as3 = [$as2, "https://d18ka9rqpfd3lo.cloudfront.net", "https://d37n0wjehmw08f.cloudfront.net"];
let $as4 = "https://sjljsla.lkkwip.cn";
let $as5 = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.6 Mobile/15E148 Safari/604.1";
let $as6 = "BuildID=com.abc.Butterfly;SysType=ios;DevID=00000000000000000000000000000;Ver=1.0.0;DevType=iPhone;DeviceBrand=APPLE;DeviceModel=iPhone;SystemName=iOS;SystemVersion=18.7;Terminal=1;IsH5=1;Sid=00000000000000000000000000000000";
let $as7 = "huangguo-session.json";
let $as8 = 30;
let $as9 = 2;
let $as10 = 6e4;
let $as11 = 864e5;
let $as12 = "0001-01-01T00:00:00Z";
let $as13 = "\u7AD9\u6E90\u672A\u8FD4\u56DE\u6709\u6548\u7684\u64AD\u653E\u5217\u8868\uFF0C\u94FE\u63A5\u53EF\u80FD\u5DF2\u5931\u6548";
let $as14 = /^[\t\n\v\f\r \u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]+|[\t\n\v\f\r \u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]+$/g;
let $as15 = /(?:第[\t\n\f\r ]*0*(\d+)[\t\n\f\r ]*(?:集|话|期)|(?:更新至|共|全)[\t\n\f\r ]*0*(\d+)[\t\n\f\r ]*(?:集|话|期)|(?:episode|ep)[\t\n\f\r ]*#?[\t\n\f\r ]*0*(\d+))/i;
let $as16 = /(?:全[\t\n\f\r ]*\d+[\t\n\f\r ]*集|\d+[\t\n\f\r ]*集全|已完结|大结局)/;
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function goTrim(value) {
  return String(value).replace($as14, "");
}
function stringField(value) {
  return typeof value === "string" ? value : "";
}
function firstNonEmpty() {
  for (let $as17 = 0; $as17 < arguments.length; $as17++) {
    let $as18 = typeof arguments[$as17] === "string" ? goTrim(arguments[$as17]) : "";
    if ($as18 !== "") return $as18;
  }
  return "";
}
function byteLength(value) {
  return host.utf8Encode(value).length;
}
function truncate(value, limit) {
  let $as19 = goTrim(value);
  let $as20 = Array.from($as19);
  return $as20.length <= limit ? $as19 : $as20.slice(0, limit).join("") + "...";
}
function mapString(record) {
  for (let $as21 = 1; $as21 < arguments.length; $as21++) {
    let $as22 = arguments[$as21];
    if (!Reflect.apply(Object.prototype.hasOwnProperty, record, [$as22])) continue;
    let $as23 = record[$as22];
    if (typeof $as23 === "string") {
      if (goTrim($as23) !== "") return goTrim($as23);
    } else if (typeof $as23 === "boolean" || typeof $as23 === "number") {
      return String($as23);
    }
  }
  return "";
}
function mapStringSlice(record, key) {
  let $as24 = [];
  let $as25 = raw => {
    let $as27 = goTrim(raw);
    if ($as27 !== "" && $as24.indexOf($as27) < 0) $as24.push($as27);
  };
  let $as26 = record[key];
  if (typeof $as26 === "string") {
    for (let $as28 of $as26.split(/[,/，、]/)) $as25($as28);
  } else if (Array.isArray($as26)) {
    for (let $as29 of $as26) {
      if (isRecord($as29)) {
        let $as30 = mapString($as29, "name", "title", "label", "tag");
        if ($as30 !== "") $as25($as30);
      } else {
        $as25($as29 === null ? "<nil>" : String($as29));
      }
    }
  }
  return $as24.length ? $as24 : null;
}
function escapeComponent(value) {
  return encodeURIComponent(String(value)).replace(/[!'()*]/g, character => "%" + character.charCodeAt(0).toString(16).toUpperCase());
}
function pathEscape(value) {
  return escapeComponent(value).replace(/%(24|26|2B|3A|3D|40)/g, (sequence, code) => String.fromCharCode(parseInt(code, 16)));
}
function queryEscape(value) {
  return escapeComponent(value).replace(/%20/g, "+");
}
function tryParseUrl(raw) {
  try {
    return host.parseUrl(raw);
  } catch ($as31) {
    return null;
  }
}
function queryValue(rawQuery, name) {
  for (let $as32 of rawQuery.split("&")) {
    if ($as32 === "" || $as32.indexOf(";") >= 0) continue;
    let $as33 = $as32.indexOf("=");
    let $as34 = $as33 < 0 ? $as32 : $as32.slice(0, $as33);
    let $as35 = $as33 < 0 ? "" : $as32.slice($as33 + 1);
    try {
      if (decodeURIComponent($as34.replace(/\+/g, " ")) !== name) continue;
      return decodeURIComponent($as35.replace(/\+/g, " "));
    } catch ($as36) {
      continue;
    }
  }
  return "";
}
function htmlUnescape(value) {
  let $as37 = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'"
  };
  return value.replace(/&(?:#([0-9]+)|#[xX]([0-9a-fA-F]+)|(amp|lt|gt|quot|apos));?/g, (match, decimal, hex, name) => {
    if (name) return $as37[name];
    let $as38 = decimal ? parseInt(decimal, 10) : parseInt(hex, 16);
    return $as38 > 0 && $as38 <= 1114111 && ($as38 < 55296 || $as38 > 57343) ? String.fromCodePoint($as38) : "\uFFFD";
  });
}
function resolveProviderURL(base, ref) {
  let $as39 = goTrim(htmlUnescape(ref));
  if ($as39 === "") return "";
  $as39 = $as39.split("\\/").join("/");
  if ($as39.startsWith("//")) return "https:" + $as39;
  let $as40 = tryParseUrl($as39);
  if (!$as40) return $as39;
  if ($as40.scheme) return $as40.scheme === "http" ? "https" + $as40.href.slice(4) : $as40.href;
  let $as41;
  try {
    $as41 = host.resolveUrl(base, $as39);
  } catch ($as42) {
    return $as39;
  }
  return $as41.startsWith("http:") ? "https" + $as41.slice(4) : $as41;
}
function isHTTPMediaURL(raw) {
  let $as43 = tryParseUrl(goTrim(raw));
  return !!$as43 && ($as43.scheme === "http" || $as43.scheme === "https") && $as43.hostname !== "" && !$as43.userInfo;
}
function timeMs(text) {
  let $as44 = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(Z|([+-])(\d{2}):(\d{2}))$/.exec(text);
  if (!$as44) return NaN;
  let $as45 = /* @__PURE__ */new Date(0);
  $as45.setUTCFullYear(Number($as44[1]), Number($as44[2]) - 1, Number($as44[3]));
  $as45.setUTCHours(Number($as44[4]), Number($as44[5]), Number($as44[6]), $as44[7] ? Math.floor(Number("0." + $as44[7]) * 1e3) : 0);
  let $as46 = $as44[8] === "Z" ? 0 : ($as44[9] === "-" ? -1 : 1) * (Number($as44[10]) * 60 + Number($as44[11])) * 6e4;
  return $as45.getTime() - $as46;
}
function jsonKind(value) {
  if (Array.isArray(value)) return "array";
  if (typeof value === "boolean") return "bool";
  return typeof value;
}
function codeText(value) {
  return value === void 0 ? "" : JSON.stringify(value).replace(/^"+|"+$/g, "");
}
function apiError(code, message) {
  let $as47 = new Error("\u9EC4\u679C API \u9519\u8BEF " + code + ": " + message);
  $as47.apiCode = code;
  return $as47;
}
function concatBytes() {
  let $as48 = 0;
  for (let $as51 = 0; $as51 < arguments.length; $as51++) $as48 += arguments[$as51].length;
  let $as49 = new Uint8Array($as48);
  let $as50 = 0;
  for (let $as52 = 0; $as52 < arguments.length; $as52++) {
    $as49.set(arguments[$as52], $as50);
    $as50 += arguments[$as52].length;
  }
  return $as49;
}
function pkcs7Pad(value) {
  let $as53 = 16 - value.length % 16;
  let $as54 = new Uint8Array(value.length + $as53);
  $as54.set(value);
  $as54.fill($as53, value.length);
  return $as54;
}
function pkcs7Unpad(value) {
  if (value.length === 0 || value.length % 16 !== 0) throw new Error("invalid pkcs7 length");
  let $as55 = value[value.length - 1];
  if ($as55 === 0 || $as55 > 16 || $as55 > value.length) throw new Error("invalid pkcs7 padding");
  for (let $as56 = value.length - $as55; $as56 < value.length; $as56++) {
    if (value[$as56] !== $as55) throw new Error("invalid pkcs7 padding bytes");
  }
  return value.slice(0, value.length - $as55);
}
function encryptParam(params, access) {
  let $as57 = pkcs7Pad(host.utf8Encode(JSON.stringify(params)));
  return host.base64Encode(host.aesCbcEncrypt(host.utf8Encode(access.paramKey), host.utf8Encode(access.paramIV), $as57));
}
function decryptResponse(value, interfaceKey) {
  let $as58 = host.base64Decode(goTrim(value).replace(/[\r\n]/g, ""));
  if ($as58.length < 12) throw new Error("encrypted payload too short");
  let $as59 = concatBytes(host.utf8Encode(interfaceKey), $as58.slice(0, 12));
  let $as60 = $as59.length >> 1;
  let $as61 = host.sha256($as59).slice(8, 24);
  let $as62 = host.sha256(concatBytes($as61, $as59.slice(0, $as60)));
  let $as63 = host.sha256(concatBytes($as59.slice($as60), $as61));
  let $as64 = concatBytes($as62.slice(0, 8), $as63.slice(8, 24), $as62.slice(24));
  let $as65 = concatBytes($as63.slice(0, 4), $as62.slice(12, 20), $as63.slice(28));
  let $as66 = $as58.slice(12);
  if ($as66.length % 16 !== 0) throw new Error("ciphertext is not block aligned");
  return pkcs7Unpad($as66.length ? host.aesCbcDecrypt($as64, $as65, $as66) : $as66);
}
function hashEnabled(value) {
  if (value === void 0 || value === null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    let $as67 = goTrim(value.toLowerCase());
    return $as67 !== "" && $as67 !== "false" && $as67 !== "0" && $as67 !== "null";
  }
  return true;
}
function validToken(token) {
  return byteLength(token) <= 4096 && !/[\r\n\t ]/.test(token);
}
function validProtocol(protocol) {
  return byteLength(protocol.interfaceKey) > 0 && byteLength(protocol.interfaceKey) <= 512 && byteLength(protocol.paramKey) === 16 && byteLength(protocol.paramIV) === 16;
}
function parseProtocol(script) {
  let $as68 = name => {
    let $as70 = new RegExp(`["']` + name + `["'][\\t\\n\\f\\r ]*[:,][\\t\\n\\f\\r ]*["']([^"'\\\\\\r\\n]+)["']`).exec(script);
    return $as70 ? $as70[1] : "";
  };
  let $as69 = {
    interfaceKey: $as68("interfaceKey"),
    paramKey: $as68("parameterKey"),
    paramIV: $as68("parameterIv")
  };
  if (!validProtocol($as69)) throw new Error("\u9EC4\u679C\u5B98\u7F51\u534F\u8BAE\u5DF2\u53D8\u5316\uFF0C\u65E0\u6CD5\u8BC6\u522B\u5F53\u524D\u63A5\u53E3\u53C2\u6570");
  return $as69;
}
function emptySession() {
  return {
    version: 1,
    scope: $as2,
    deviceId: "",
    token: "",
    protocol: {
      interfaceKey: "",
      paramKey: "",
      paramIV: ""
    },
    updatedAt: $as12
  };
}
function optionalString(value) {
  return value === void 0 || value === null || typeof value === "string";
}
function loadSession() {
  let $as71 = "";
  try {
    $as71 = host.loadState($as7);
  } catch ($as75) {
    return emptySession();
  }
  if (!$as71 || byteLength($as71) > 16384) return emptySession();
  let $as72;
  try {
    $as72 = JSON.parse($as71);
  } catch ($as76) {
    return emptySession();
  }
  if (!isRecord($as72)) return emptySession();
  let $as73 = $as72.protocol === void 0 || $as72.protocol === null ? {} : $as72.protocol;
  if (!isRecord($as73) || !optionalString($as73.interfaceKey) || !optionalString($as73.paramKey) || !optionalString($as73.paramIV)) return emptySession();
  if (!optionalString($as72.scope) || !optionalString($as72.deviceId) || !optionalString($as72.token) || !optionalString($as72.updatedAt)) return emptySession();
  if (typeof $as72.updatedAt === "string" && isNaN(timeMs($as72.updatedAt))) return emptySession();
  let $as74 = $as72.token || "";
  if ($as72.version !== 1 || $as72.scope !== $as2 || !/^[A-Fa-f0-9]{16}[0-9]{13}$/.test($as72.deviceId || "") || !validToken($as74)) return emptySession();
  return {
    version: 1,
    scope: $as2,
    deviceId: $as72.deviceId,
    token: $as74,
    protocol: {
      interfaceKey: $as73.interfaceKey || "",
      paramKey: $as73.paramKey || "",
      paramIV: $as73.paramIV || ""
    },
    updatedAt: $as72.updatedAt || $as12
  };
}
function saveSession(state) {
  try {
    host.saveState($as7, JSON.stringify(state));
  } catch ($as77) {
    host.log("\u9EC4\u679C\u8BBF\u5BA2\u4F1A\u8BDD\u672A\u80FD\u4FDD\u5B58\uFF0C\u672C\u6B21\u4F1A\u8BDD\u4ECD\u53EF\u4F7F\u7528");
  }
}
function sessionState() {
  let $as78 = host.cacheGet("state");
  return $as78 !== null ? JSON.parse($as78) : loadSession();
}
function frontendScript() {
  let $as79 = host.fetchText({
    url: $as0 + "/",
    referer: $as0 + "/"
  }).body;
  let $as80 = /<script\b[^>]*\bsrc=["']([^"']+)["']/gi;
  let $as81;
  while (($as81 = $as80.exec($as79)) !== null) {
    let $as82 = $as81[1];
    if ($as82.indexOf("/main-") < 0 || !$as82.endsWith(".js")) continue;
    let $as83 = resolveProviderURL($as0 + "/", $as82);
    let $as84 = tryParseUrl($as83);
    if (!$as84 || $as84.hostname !== $as1) continue;
    return host.fetchText({
      url: $as83,
      referer: $as0 + "/"
    }).body;
  }
  throw new Error("\u9EC4\u679C\u5B98\u7F51\u672A\u63D0\u4F9B\u53EF\u8BC6\u522B\u7684\u63A5\u53E3\u811A\u672C");
}
function bootstrap(state) {
  let $as85 = state.protocol;
  if (!validProtocol($as85) || Date.now() - timeMs(state.updatedAt) > $as11) {
    let $as87;
    try {
      $as87 = frontendScript();
    } catch ($as88) {
      throw new Error("\u83B7\u53D6\u9EC4\u679C\u5B98\u7F51\u534F\u8BAE\u5931\u8D25: " + $as88.message);
    }
    $as85 = parseProtocol($as87);
    state.protocol = $as85;
    state.updatedAt = (/* @__PURE__ */new Date()).toISOString();
  }
  let $as86 = {
    interfaceKey: $as85.interfaceKey,
    paramKey: $as85.paramKey,
    paramIV: $as85.paramIV,
    token: "",
    deviceId: "",
    anonymous: true
  };
  if (!validProtocol($as86)) throw new Error("\u9EC4\u679C API \u534F\u8BAE\u914D\u7F6E\u65E0\u6548\uFF0C\u8BF7\u66F4\u65B0\u5E94\u7528\u540E\u91CD\u8BD5");
  if (state.deviceId === "") state.deviceId = host.hexEncode(host.randomBytes(8)).toUpperCase() + String(Date.now());
  $as86.deviceId = state.deviceId;
  $as86.token = state.token;
  if ($as86.token === "") {
    let $as89;
    try {
      $as89 = legacyRequest("POST", "/api/app/mine/login/h5", {
        devID: $as86.deviceId,
        isAppStore: false,
        sysType: "ios"
      }, $as86);
    } catch ($as92) {
      throw new Error("\u9EC4\u679C\u8BBF\u5BA2\u767B\u5F55\u5931\u8D25: " + $as92.message);
    }
    let $as90 = null;
    try {
      $as90 = JSON.parse($as89);
    } catch ($as93) {
      $as90 = null;
    }
    let $as91 = isRecord($as90) && typeof $as90.token === "string" ? $as90.token : "";
    if ($as91 === "" || !validToken($as91)) throw new Error("\u9EC4\u679C\u8BBF\u5BA2\u767B\u5F55\u672A\u8FD4\u56DE\u6709\u6548\u4EE4\u724C");
    $as86.token = $as91;
    state.token = $as91;
  }
  saveSession(state);
  return $as86;
}
function credentials() {
  let $as94 = host.cacheGet("access");
  if ($as94 !== null) return JSON.parse($as94);
  return host.exclusive(() => {
    let $as95 = host.cacheGet("access");
    if ($as95 !== null) return JSON.parse($as95);
    let $as96 = host.cacheGet("accessError");
    if ($as96 !== null) throw new Error($as96);
    let $as97 = sessionState();
    try {
      let $as98 = bootstrap($as97);
      host.cacheSet("state", JSON.stringify($as97), 0);
      host.cacheSet("access", JSON.stringify($as98), 0);
      return $as98;
    } catch ($as99) {
      host.cacheSet("state", JSON.stringify($as97), 0);
      host.cacheSet("accessError", $as99.message, $as10);
      throw $as99;
    }
  });
}
function invalidateToken(access) {
  host.exclusive(() => {
    let $as100 = host.cacheGet("access");
    if (!access.anonymous || $as100 === null || JSON.parse($as100).token !== access.token) return;
    let $as101 = sessionState();
    $as101.token = "";
    host.cacheSet("state", JSON.stringify($as101), 0);
    host.cacheSet("access", null, 0);
    host.cacheSet("accessError", null, 0);
  });
}
function xUserAgent(access) {
  if (access.deviceId === "") return $as6;
  return $as6.replace("DevID=00000000000000000000000000000", "DevID=" + access.deviceId);
}
function probeAPIHost(base) {
  let $as102 = host.fetch({
    method: "GET",
    url: base + "/api/app/ping/check",
    headers: {
      "User-Agent": $as5
    },
    limit: 65536,
    timeoutMs: 4e3,
    followRedirects: true,
    anyStatus: true
  });
  let $as103 = false;
  try {
    let $as104 = JSON.parse($as102.body);
    $as103 = isRecord($as104) && $as104.code === 200;
  } catch ($as105) {
    $as103 = false;
  }
  if ($as102.status !== 200 || !$as103) throw new Error(host.parseUrl(base).hostname + " API \u5065\u5EB7\u68C0\u67E5\u5931\u8D25 (HTTP " + $as102.status + ")");
}
function discoverAPIHosts() {
  let $as106 = frontendScript();
  let $as107 = /https:\/\/[a-z0-9]+\.cloudfront\.net/g;
  let $as108 = [];
  let $as109;
  while (($as109 = $as107.exec($as106)) !== null) {
    if ($as109[0] !== $as0 && $as108.indexOf($as109[0]) < 0) {
      $as108.push($as109[0]);
      if ($as108.length === 8) break;
    }
  }
  let $as110 = $as108.filter(address => $as3.indexOf(address) >= 0);
  if ($as110.length === 0) throw new Error("\u5B98\u7F51\u524D\u7AEF\u672A\u63D0\u4F9B\u53EF\u8BC6\u522B\u7684 API \u5730\u5740\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u6216\u66F4\u65B0\u5E94\u7528");
  return $as110;
}
function apiEndpoint() {
  let $as111 = host.cacheGet("apiBase");
  if ($as111 !== null) return $as111;
  let $as112 = {};
  let $as113 = null;
  let $as114 = $as3;
  for (let $as115 = 0; $as115 < 2; $as115++) {
    if ($as115 === 1) {
      try {
        $as114 = discoverAPIHosts();
      } catch ($as116) {
        $as113 = $as116;
        break;
      }
    }
    for (let $as117 of $as114) {
      if ($as112[$as117] || host.cacheGet("apiFailure:" + $as117) !== null) continue;
      $as112[$as117] = true;
      try {
        probeAPIHost($as117);
      } catch ($as118) {
        $as113 = $as118;
        continue;
      }
      host.cacheSet("apiBase", $as117, 0);
      return $as117;
    }
  }
  throw new Error("\u9EC4\u679C\u539F API \u7684\u5019\u9009\u57DF\u540D\u5747\u4E0D\u53EF\u7528: " + ($as113 ? $as113.message : "%!w(<nil>)"));
}
function resetAPIEndpoint(failed) {
  host.cacheSet("apiFailure:" + failed, "1", $as10);
  if (host.cacheGet("apiBase") === failed) host.cacheSet("apiBase", null, 0);
}
function readEnvelope(body, access) {
  let $as119;
  try {
    $as119 = JSON.parse(body);
  } catch ($as123) {
    return {
      retry: $as123
    };
  }
  if ($as119 === null) $as119 = {};
  if (!isRecord($as119)) return {
    retry: new Error("json: cannot unmarshal " + jsonKind($as119) + " into Go value of type apiEnvelope")
  };
  if (!optionalString($as119.msg)) return {
    retry: new Error("json: cannot unmarshal " + jsonKind($as119.msg) + " into Go struct field apiEnvelope.msg of type string")
  };
  let $as120 = codeText($as119.code);
  if ($as120 !== "" && $as120 !== "null" && $as120 !== "200" && $as120 !== "0") {
    let $as124 = firstNonEmpty($as119.msg, "\u8BF7\u68C0\u67E5\u8BBF\u95EE\u914D\u7F6E\u6216\u5237\u65B0\u767B\u5F55\u51ED\u8BC1");
    if (access.token !== "") $as124 = $as124.split(access.token).join("[\u5DF2\u9690\u85CF]");
    throw apiError(truncate($as120, 20), truncate($as124, 160));
  }
  let $as121 = Reflect.apply(Object.prototype.hasOwnProperty, $as119, ["data"]);
  let $as122 = $as121 ? JSON.stringify($as119.data) : "";
  if (hashEnabled($as119.hash) && $as121) {
    let $as125 = $as119.data;
    if ($as125 !== null && typeof $as125 !== "string") return {
      retry: new Error("json: cannot unmarshal " + jsonKind($as125) + " into Go value of type string")
    };
    try {
      $as122 = host.utf8Decode(decryptResponse($as125 === null ? "" : $as125, access.interfaceKey));
    } catch ($as126) {
      return {
        retry: $as126
      };
    }
  }
  if ($as122 === "" || $as122 === "null") throw new Error("\u9EC4\u679C API \u672A\u8FD4\u56DE\u6570\u636E\uFF0C\u8BF7\u68C0\u67E5\u767B\u5F55\u51ED\u8BC1\u6216\u63A5\u53E3\u662F\u5426\u53D8\u66F4");
  return {
    payload: $as122
  };
}
function legacyRequest(method, apiPath, params, access) {
  let $as127 = null;
  for (let $as128 = 1; $as128 <= $as9; $as128++) {
    if ($as128 > 1) host.sleep($as128 * 1e3);
    let $as129 = apiPath;
    let $as130 = "";
    if (params !== null) {
      let $as135 = encryptParam(params, access);
      if (method === "GET") $as129 += ($as129.indexOf("?") >= 0 ? "&" : "?") + "data=" + queryEscape($as135);else $as130 = JSON.stringify({
        data: $as135
      });
    }
    let $as131 = apiEndpoint();
    let $as132 = {
      Accept: "application/json",
      temp: "test",
      "X-User-Agent": xUserAgent(access),
      Origin: $as0,
      Referer: $as0 + "/",
      "User-Agent": $as5
    };
    if (access.token !== "") $as132.Authorization = access.token;
    if ($as130 !== "") $as132["Content-Type"] = "application/json";
    let $as133;
    try {
      $as133 = host.fetch({
        method,
        url: $as131 + $as129,
        headers: $as132,
        body: $as130,
        limit: 20 * 1024 * 1024,
        timeoutMs: 12e3,
        followRedirects: true
      });
    } catch ($as136) {
      $as127 = $as136;
      let $as137 = Number($as136 && $as136.status) || 0;
      if ($as136 && $as136.oversized) throw new Error("API \u54CD\u5E94\u8FC7\u5927");
      if ($as137 === 0) {
        if ($as136 && $as136.backoff) throw $as136;
        resetAPIEndpoint($as131);
      } else if ($as137 >= 500) {
        resetAPIEndpoint($as131);
      } else if ($as137 >= 400) {
        throw $as136;
      }
      continue;
    }
    let $as134 = readEnvelope($as133.body, access);
    if ($as134.retry) {
      $as127 = $as134.retry;
      continue;
    }
    return $as134.payload;
  }
  throw $as127;
}
function fetchAPI(apiPath, params) {
  for (let $as138 = 0; $as138 < 2; $as138++) {
    let $as139 = credentials();
    let $as140;
    try {
      $as140 = legacyRequest("GET", apiPath, params, $as139);
    } catch ($as141) {
      if ($as138 === 0 && $as139.anonymous && $as141 && $as141.apiCode === "5005") {
        invalidateToken($as139);
        continue;
      }
      throw $as141;
    }
    return JSON.parse($as140);
  }
  throw new Error("\u9EC4\u679C\u8BBF\u5BA2\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
}
function validCategory(category) {
  return typeof category === "string" && goTrim(category) === category;
}
function validNativeCategory(category) {
  if (category === "") return true;
  if (byteLength(category) > 128 || /[|/\\\u0000\r\n]/.test(category)) return false;
  return validCategory(category);
}
function coverPathFromAny(value) {
  if (typeof value === "string") {
    let $as142 = goTrim(value);
    if ($as142 === "") return "";
    if ($as142.startsWith("//")) return "https:" + $as142;
    if ($as142.startsWith("/api/ui/image")) {
      let $as144 = tryParseUrl($as142);
      if ($as144) {
        let $as145 = goTrim(queryValue($as144.query, "url"));
        if ($as145 !== "") return $as145;
      }
    }
    let $as143 = tryParseUrl($as142);
    if ($as143 && $as143.scheme) return $as143.href;
    return $as142.replace(/^\/+/, "");
  }
  if (Array.isArray(value)) {
    for (let $as146 of value) {
      let $as147 = coverPathFromAny($as146);
      if ($as147 !== "") return $as147;
    }
    return "";
  }
  if (isRecord(value)) {
    for (let $as148 of ["url", "src", "path", "cover", "coverUrl", "cover_url", "image", "pic", "poster"]) {
      let $as149 = coverPathFromAny(value[$as148]);
      if ($as149 !== "") return $as149;
    }
  }
  return "";
}
function legacyCoverURL(value) {
  let $as150 = goTrim(coverPathFromAny(value));
  if ($as150 === "") return "";
  if ($as150.startsWith("//")) $as150 = "https:" + $as150;
  let $as151 = tryParseUrl($as150);
  if (!$as151 || $as151.userInfo) return "";
  if ($as151.scheme) return ($as151.scheme === "http" || $as151.scheme === "https") && $as151.hostname !== "" ? $as150 : "";
  if ($as150.indexOf("..") >= 0 || $as150.indexOf("://") >= 0) return "";
  $as150 = $as150.replace(/^\/+/, "");
  if ($as150.startsWith("upload/") || $as150.startsWith("upload_01/")) return "https://pic.zdmhyg.cn/" + $as150;
  return "https://zzzznnn.lkkwip.cn/" + $as150;
}
function firstCover(record, keys) {
  for (let $as152 of keys) {
    let $as153 = legacyCoverURL(record[$as152]);
    if ($as153 !== "") return $as153;
  }
  return "";
}
function releaseStatusFromRemark(remark) {
  if (remark.indexOf("\u672A\u5B8C\u7ED3") >= 0 || remark.indexOf("\u66F4\u65B0\u81F3") >= 0 || remark.indexOf("\u8FDE\u8F7D") >= 0) return "ongoing";
  if ($as16.test(remark) || remark.indexOf("\u5B8C\u7ED3") >= 0) return "finished";
  return "unknown";
}
function episodeIndex(text, fallback) {
  let $as154 = $as15.exec(text);
  if ($as154) {
    for (let $as155 = 1; $as155 < $as154.length; $as155++) {
      if ($as154[$as155] && Number($as154[$as155]) > 0) return Number($as154[$as155]);
    }
  }
  return fallback;
}
function episodeNumber(chapter, fallback) {
  let $as156 = chapter.currentEpisode;
  if (typeof $as156 === "number" && Number.isInteger($as156) && $as156 > 0) return $as156;
  if (typeof $as156 === "string") return episodeIndex($as156, fallback);
  return episodeIndex(stringField(chapter.title), fallback);
}
function episodeString(chapter, fallback) {
  let $as157 = chapter.currentEpisode;
  if (typeof $as157 === "string" && goTrim($as157) !== "") return goTrim($as157);
  if (typeof $as157 === "number" && $as157 > 0) return String(Math.trunc($as157));
  return String(fallback);
}
function uniqueChapters(chapters) {
  let $as158 = {};
  let $as159 = [];
  chapters.forEach((chapter, index) => {
    let $as160 = stringField(chapter.id) || stringField(chapter.videoUrl) || "idx_" + index;
    if ($as158[$as160]) return;
    $as158[$as160] = true;
    $as159.push(chapter);
  });
  return $as159;
}
function sortChapters(chapters) {
  return chapters.map((chapter, position) => ({
    chapter,
    position,
    number: episodeNumber(chapter, position + 1)
  })).sort((left, right) => {
    if (left.number !== right.number) return left.number - right.number;
    if (left.chapter.id !== right.chapter.id) return left.chapter.id < right.chapter.id ? -1 : 1;
    return left.position - right.position;
  }).map(entry => entry.chapter);
}
function parseTabs(raw) {
  let $as161 = Array.isArray(raw) ? raw : isRecord(raw) && Array.isArray(raw.list) ? raw.list : [];
  return $as161.filter(isRecord).map(tab => ({
    id: stringField(tab.id),
    name: stringField(tab.name)
  }));
}
function tagList(record) {
  let $as162 = mapStringSlice(record, "tagNames");
  if ($as162) return $as162;
  let $as163 = (mapStringSlice(record, "tags") || []).filter(tag => !/^[0-9a-f]{24}$/i.test(tag));
  return $as163.length ? $as163 : null;
}
function categories() {
  let $as164 = parseTabs(fetchAPI("/api/app/playlet-tab/all", null));
  let $as165 = $as164.filter(tab => validNativeCategory(tab.id) && tab.id !== "" && tab.name !== "");
  return $as165.length ? $as165 : null;
}
function catalogDrama(item, tab) {
  let $as166 = Object.assign({}, item);
  $as166.sourceId = item.id;
  $as166.source = host.source;
  $as166.id = host.dramaId(item.id);
  $as166.channelName = tab.name;
  $as166.tags = tagList(item);
  $as166.categoryName = firstNonEmpty(item.categoryName, item.category_name, item.category, tab.name);
  let $as167 = firstCover(item, ["coverUrl", "cover_url", "cover", "imageUrl", "image_url", "image", "img", "pic", "picture", "poster", "thumb", "thumbnail"]);
  if ($as167 !== "") {
    $as166.cover = $as167;
    $as166.coverUrl = $as167;
  }
  return $as166;
}
function catalogPage(page, category) {
  let $as168 = parseTabs(fetchAPI("/api/app/playlet-tab/all", null));
  if ($as168.length === 0) throw new Error("\u9EC4\u679C\u65E7 API \u672A\u8FD4\u56DE\u53EF\u7528\u5206\u7C7B");
  let $as169 = {};
  let $as170 = [];
  let $as171 = [];
  let $as172 = false;
  for (let $as173 of $as168) {
    if ($as173.id === "" || category !== "" && category !== $as173.id) continue;
    let $as174;
    try {
      $as174 = fetchAPI("/api/app/playlet/home/tab/" + pathEscape($as173.id), {
        pageNumber: String(page),
        pageSize: String($as8),
        tabSortType: "1"
      });
    } catch ($as176) {
      $as171.push($as173.name + ": " + $as176.message);
      $as172 = true;
      continue;
    }
    let $as175 = isRecord($as174) && Array.isArray($as174.list) ? $as174.list : [];
    $as172 = $as172 || $as175.length >= $as8;
    for (let $as177 of $as175) {
      if (!isRecord($as177) || typeof $as177.id !== "string" || $as177.id === "" || $as169[$as177.id]) continue;
      $as169[$as177.id] = true;
      $as170.push(catalogDrama($as177, $as173));
    }
  }
  if (category !== "" && !$as168.some(tab => tab.id === category)) throw new Error("\u6B64\u5206\u7C7B\u5DF2\u8C03\u6574\uFF0C\u8BF7\u5237\u65B0\u5206\u7C7B\u5217\u8868");
  return {
    items: $as170.length ? $as170 : null,
    hasMore: $as172,
    warning: $as171.join("\n")
  };
}
function detailDrama(fields, sourceID) {
  let $as178 = {
    id: host.dramaId(sourceID),
    source: host.source,
    sourceId: sourceID,
    title: stringField(fields.title),
    name: stringField(fields.name),
    desc: mapString(fields, "desc", "description", "summary"),
    intro: mapString(fields, "intro"),
    categoryName: mapString(fields, "categoryName", "category_name", "typeName", "type_name", "sortName", "sort_name", "category"),
    heat: mapString(fields, "heat"),
    views: mapString(fields, "views", "play_count"),
    onlineDate: mapString(fields, "onlineDate", "online_date", "issue_date"),
    tags: tagList(fields),
    releaseStatus: mapString(fields, "releaseStatus", "release_status") || releaseStatusFromRemark(mapString(fields, "remark"))
  };
  for (let $as180 of ["cover", "coverUrl", "cover_url", "image", "imageUrl", "image_url", "img", "pic", "picture", "poster", "thumb", "thumbnail", "totalEpisode", "total_episode", "episodeCount", "episode_count", "chapterCount", "chapter_count", "total", "episodes"]) {
    if (fields[$as180] !== void 0) $as178[$as180] = fields[$as180];
  }
  if (typeof fields.vip === "boolean") $as178.vip = fields.vip;
  let $as179 = firstCover($as178, ["coverUrl", "cover_url", "cover", "imageUrl", "image_url", "image", "img", "pic", "poster"]);
  if ($as179 !== "") {
    $as178.cover = $as179;
    $as178.coverUrl = $as179;
  }
  return $as178;
}
function detail(sourceID) {
  let $as181 = fetchAPI("/api/app/playlet/detail/" + pathEscape(sourceID), null);
  let $as182 = isRecord($as181) ? $as181 : {};
  let $as183 = Array.isArray($as182.chapters) ? $as182.chapters.filter(isRecord) : [];
  if ($as183.length === 0) {
    let $as185 = fetchAPI("/api/app/playlet-chapter/list/" + pathEscape(sourceID), null);
    if (!Array.isArray($as185)) throw new Error("json: cannot unmarshal " + jsonKind($as185) + " into Go value of type []core.Chapter");
    $as183 = $as185.filter(isRecord);
  }
  $as183 = uniqueChapters($as183).map((chapter, index) => {
    let $as186 = Object.assign({}, chapter);
    $as186.source = host.source;
    $as186.id = host.chapterId(sourceID, firstNonEmpty(chapter.id, String(index + 1)));
    $as186.referer = $as0 + "/";
    if (episodeNumber($as186, 0) <= 0) $as186.currentEpisode = index + 1;
    $as186.title = firstNonEmpty(chapter.title, "\u7B2C" + episodeString($as186, index + 1) + "\u96C6");
    return $as186;
  });
  $as183 = sortChapters($as183);
  let $as184 = mapString($as182, "id");
  if ($as184 !== "" && $as184 !== sourceID && $as184 !== host.dramaId(sourceID)) throw new Error("\u9EC4\u679C\u65E7\u7248\u8BE6\u60C5\u4E0E\u8BF7\u6C42\u5267\u96C6\u4E0D\u7B26");
  return {
    drama: detailDrama($as182, sourceID),
    chapters: $as183.length ? $as183 : null
  };
}
function playlistExpired(error, address) {
  if (!error || error.message !== $as13) return false;
  let $as187;
  try {
    let $as188 = host.fetch({
      method: "GET",
      url: address,
      headers: {
        Referer: $as0 + "/",
        "User-Agent": $as5
      },
      limit: 65536,
      timeoutMs: 12e3,
      followRedirects: true,
      anyStatus: true
    });
    $as187 = JSON.parse($as188.body);
  } catch ($as189) {
    return false;
  }
  if ($as187 === null) $as187 = {};
  return isRecord($as187) && optionalString($as187.msg) && codeText($as187.code) === "5005";
}
function resolveMedia(task) {
  let $as190 = isRecord(task) && isRecord(task.chapter) ? task.chapter : {};
  let $as191 = stringField($as190.videoUrl);
  if ($as191 === "") throw new Error("\u6B64\u5206\u96C6\u6CA1\u6709\u53EF\u7528\u7684\u64AD\u653E\u5730\u5740");
  for (let $as192 = 0; $as192 < 2; $as192++) {
    let $as193 = credentials();
    let $as194 = apiEndpoint();
    let $as195 = $as191;
    if (!isHTTPMediaURL($as195)) {
      $as195 = $as194 + "/api/app/vid/h5/m3u8/" + pathEscape($as195.replace(/^\/+|\/+$/g, "")) + "?c=" + queryEscape($as4) + "&token=" + queryEscape($as193.token);
    }
    let $as196;
    try {
      $as196 = host.fetchPlaylist({
        url: $as195,
        referer: $as0 + "/"
      });
    } catch ($as197) {
      if ($as192 === 0 && $as193.anonymous && playlistExpired($as197, $as195)) {
        invalidateToken($as193);
        continue;
      }
      throw $as197;
    }
    return {
      url: $as196.url,
      playlist: $as196.playlist,
      referer: $as0 + "/",
      durationMs: $as196.durationMs
    };
  }
  throw new Error("\u9EC4\u679C\u65E7 API \u7684\u64AD\u653E\u4F1A\u8BDD\u5DF2\u5931\u6548\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
}
function coverAddress(drama, sourceID) {
  if (!/^[a-zA-Z0-9_-]{1,100}$/.test(sourceID)) throw new Error("\u65E0\u6548\u7684\u9EC4\u679C\u5267\u96C6 ID");
  let $as198 = fetchAPI("/api/app/playlet/detail/" + pathEscape(sourceID), null);
  let $as199 = isRecord($as198) ? $as198 : {};
  let $as200 = stringField($as199.id);
  if ($as200 !== "" && $as200 !== sourceID && $as200 !== stringField(drama && drama.id)) throw new Error("\u9EC4\u679C\u8BE6\u60C5\u4E0E\u8BF7\u6C42\u5267\u96C6\u4E0D\u7B26");
  let $as201 = firstCover($as199, ["cover", "coverUrl", "cover_url", "image", "imageUrl", "image_url", "img", "pic", "picture", "poster", "thumb", "thumbnail"]);
  if ($as201 !== "") return $as201;
  throw new Error("\u8BE6\u60C5\u6682\u672A\u8FD4\u56DE\u6D77\u62A5\u5730\u5740");
}
module.exports = {
  validCategory,
  categories,
  catalogPage,
  detail,
  resolveMedia,
  coverAddress
};
