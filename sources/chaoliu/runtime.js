let $as0 = ["https://mjv011.com", "https://mjv001.com", "https://mjv012.com", "https://mjv009.com", "https://mjv002.com", "https://mjv013.com", "https://mjv010.com", "https://mjv003.com", "https://mjv004.com", "https://mjv005.com", "https://mjv006.com", "https://mjv007.com", "https://mjv008.com", "https://mjv014.com", "https://mjv015.com"];
let $as1 = [{
  id: "chinese"
}, {
  id: "censored"
}, {
  id: "uncensored"
}, {
  id: "reducing-mosaic"
}, {
  id: "amateurjav"
}, {
  id: "dt"
}, {
  id: "animation"
}, {
  id: "CensoredAnimation"
}, {
  id: "UncensoredAnimation"
}, {
  id: "tdAnimation"
}];
let $as2 = ["/zh/chinese_IamOverEighteenYearsOld/19/index.html", "/zh/chinese_IamOverEighteenYearsOld/19/", "/zh/censored_IamOverEighteenYearsOld/19/index.html"];
let $as3 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36";
function loadState() {
  let $as4 = {};
  try {
    $as4 = JSON.parse(host.loadState("session") || "{}") || {};
  } catch ($as5) {
    $as4 = {};
  }
  return {
    site: $as4.site || $as0[0],
    cookie: $as4.cookie || "YES_Eighteen=IamOverEighteenYearsOld",
    siteIdx: Number($as4.siteIdx) || 0,
    gateIdx: Number($as4.gateIdx) || 0
  };
}
function saveState(st) {
  try {
    host.saveState("session", JSON.stringify({
      site: st.site,
      cookie: st.cookie,
      siteIdx: st.siteIdx,
      gateIdx: st.gateIdx
    }));
  } catch ($as6) {}
}
function switchSite(st) {
  st.siteIdx = (st.siteIdx + 1) % $as0.length;
  st.site = $as0[st.siteIdx];
  st.gateIdx = 0;
  saveState(st);
}
function jarMerge(st, raw) {
  if (!raw) return;
  let $as7 = Array.isArray(raw) ? raw : String(raw).split(/,(?=\s*[A-Za-z0-9_\-]+=)/);
  let $as8 = {};
  String(st.cookie || "").split(";").forEach(kv => {
    let $as9 = kv.indexOf("=");
    if ($as9 > 0) $as8[kv.slice(0, $as9).trim()] = kv.slice($as9 + 1).trim();
  });
  for (let $as10 = 0; $as10 < $as7.length; $as10++) {
    let $as11 = String($as7[$as10]).match(/^\s*([A-Za-z0-9_\-]+)=([^;]*)/);
    if ($as11) $as8[$as11[1]] = $as11[2];
  }
  if (!$as8.YES_Eighteen) $as8.YES_Eighteen = "IamOverEighteenYearsOld";
  st.cookie = Object.keys($as8).map(k => k + "=" + $as8[k]).join("; ");
}
function isAgeGate(body) {
  let $as12 = String(body || "");
  if (!$as12) return false;
  if ($as12.indexOf("scale_content") >= 0) return true;
  if ($as12.length < 8e3 && ($as12.indexOf("IamOverEighteenYearsOld") >= 0 || $as12.indexOf("Eighteen_declaration") >= 0)) {
    return true;
  }
  return false;
}
function looksOffsite(body) {
  let $as13 = String(body || "");
  if (!$as13 || $as13.length < 400) return false;
  if (isAgeGate($as13)) return false;
  let $as14 = $as13.indexOf("_content/") >= 0 || $as13.indexOf("_list/") >= 0 || $as13.indexOf("mvarr") >= 0 || $as13.indexOf("application/ld+json") >= 0 || /class=['"]post/i.test($as13) || $as13.indexOf("chinese_list") >= 0 || $as13.indexOf("fc_search") >= 0 || $as13.indexOf("play.php") >= 0 || $as13.indexOf("numresolution") >= 0 || $as13.indexOf("jfun_show") >= 0;
  if ($as14) return false;
  let $as15 = /mavrtracktor|popads|popcash|exoclick|juicyads|propellerads|adsterra|clickadu/i.test($as13) || /window\.location\s*=\s*['"]https?:\/\//i.test($as13) && $as13.length < 3e3 || /<meta[^>]+http-equiv=['"]refresh['"]/i.test($as13) && $as13.length < 3e3;
  return $as15;
}
function passGate(st, gateBody) {
  let $as16 = String(gateBody || "");
  let $as17 = [];
  let $as18 = /window\.location\s*=\s*['"]([^'"]+)['"]/g;
  let $as19;
  while ($as19 = $as18.exec($as16)) {
    let $as22 = $as19[1];
    if (!/IamOverEighteenYearsOld/i.test($as22)) continue;
    let $as23 = $as22.match(/^https?:\/\/[^/]+(\/.*)$/i);
    if ($as23) $as22 = $as23[1];
    if ($as22.charAt(0) === "/") $as17.push($as22);
  }
  let $as20 = $as17.concat($as2);
  let $as21 = Math.min($as20.length, 2);
  for (let $as24 = 0; $as24 < $as21; $as24++) {
    let $as25 = $as20[(st.gateIdx + $as24) % $as20.length];
    st.gateIdx++;
    try {
      let $as26 = host.fetch({
        url: st.site + $as25,
        method: "GET",
        headers: baseHeaders(st, st.site + "/"),
        timeoutMs: 1e4,
        anyStatus: true,
        followRedirects: true
      });
      if ($as26 && $as26.headers) jarMerge(st, $as26.headers["set-cookie"] || $as26.headers["Set-Cookie"] || "");
      let $as27 = String($as26 && $as26.body || "");
      if ($as27 && !isAgeGate($as27) && !looksOffsite($as27)) {
        saveState(st);
        return true;
      }
    } catch ($as28) {}
  }
  saveState(st);
  return false;
}
function baseHeaders(st, referer) {
  return {
    "User-Agent": $as3,
    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en-US;q=0.8,en;q=0.7",
    "Cache-Control": "no-cache",
    Pragma: "no-cache",
    "Upgrade-Insecure-Requests": "1",
    Referer: referer || st.site + "/",
    Cookie: st.cookie || "YES_Eighteen=IamOverEighteenYearsOld"
  };
}
function stripTags(s) {
  return String(s == null ? "" : s).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
function unesc(s) {
  return stripTags(String(s == null ? "" : s).replace(/&amp;?/g, "&").replace(/&lt;?/g, "<").replace(/&gt;?/g, ">").replace(/&quot;?/g, '"').replace(/&#0?39;?/g, "'").replace(/&nbsp;?/g, " "));
}
function abs(st, u) {
  let $as29 = String(u == null ? "" : u).trim();
  if (!$as29) return "";
  if ($as29.startsWith("//")) return "https:" + $as29;
  if (/^https?:/i.test($as29)) return $as29;
  if ($as29.startsWith("/")) return st.site + $as29;
  return st.site + "/" + $as29;
}
function relPath(path) {
  if (!path) return "/";
  if (/^https?:/i.test(path)) {
    try {
      let $as30 = host.parseUrl(path);
      return $as30 && $as30.path || "/";
    } catch ($as31) {
      return "/";
    }
  }
  return path.charAt(0) === "/" ? path : "/" + path;
}
function getHtml(st, path, referer, maxRetries) {
  let $as32 = Math.max(0, Number(maxRetries));
  let $as33 = "";
  for (let $as34 = 0; $as34 <= $as32; $as34++) {
    if ($as34 > 0) switchSite(st);
    let $as35 = relPath(path);
    let $as36 = st.site + $as35;
    let $as37;
    try {
      $as37 = host.fetch({
        url: $as36,
        method: "GET",
        headers: baseHeaders(st, referer || st.site + "/"),
        timeoutMs: 12e3,
        anyStatus: true,
        followRedirects: true,
        limit: 6 * 1024 * 1024
      });
      if ($as37 && $as37.headers) jarMerge(st, $as37.headers["set-cookie"] || $as37.headers["Set-Cookie"] || "");
    } catch ($as39) {
      $as33 = String($as39 && $as39.message || $as39);
      continue;
    }
    let $as38 = String($as37 && $as37.body || "");
    if (!$as37) {
      $as33 = "\u65E0\u54CD\u5E94";
      continue;
    }
    if ($as37.blocked) {
      $as33 = "\u62E6\u622A\u9875";
      continue;
    }
    if ($as37.status === 404) throw new Error("\u9875\u9762\u4E0D\u5B58\u5728\uFF08\u53EF\u80FD\u5DF2\u4E0B\u67B6\uFF09");
    if ($as37.status === 403 || $as37.status === 503 || $as37.status === 429) {
      $as33 = "HTTP " + $as37.status;
      continue;
    }
    if ($as37.status >= 400) {
      $as33 = "HTTP " + $as37.status;
      continue;
    }
    if (!$as38) {
      $as33 = "\u5185\u5BB9\u4E3A\u7A7A";
      continue;
    }
    if (isAgeGate($as38)) {
      passGate(st, $as38);
      $as33 = "\u5E74\u9F84\u95E8";
      try {
        $as37 = host.fetch({
          url: st.site + $as35,
          method: "GET",
          headers: baseHeaders(st, referer || st.site + "/"),
          timeoutMs: 12e3,
          anyStatus: true,
          followRedirects: true,
          limit: 6 * 1024 * 1024
        });
        if ($as37 && $as37.headers) jarMerge(st, $as37.headers["set-cookie"] || $as37.headers["Set-Cookie"] || "");
        let $as40 = String($as37 && $as37.body || "");
        if ($as40 && !$as37.blocked && !isAgeGate($as40) && !looksOffsite($as40) && $as37.status === 200) {
          saveState(st);
          return $as40;
        }
      } catch ($as41) {}
      continue;
    }
    if (looksOffsite($as38)) {
      $as33 = "\u5E7F\u544A\u8DF3\u677F";
      continue;
    }
    saveState(st);
    return $as38;
  }
  throw new Error("\u8FDE\u4E0D\u4E0A\u6F6E\u6D41AV" + ($as33 ? "\uFF08" + $as33 + "\uFF09" : ""));
}
function listUrl(type, page) {
  return "/zh/" + type + "_list/all/" + (page > 1 ? page : 1) + ".html";
}
function parseList(st, html) {
  let $as42 = String(html || "");
  let $as43 = [];
  let $as44 = {};
  let $as45 = $as42.split(/<div\s+class=['"]post/i);
  for (let $as46 = 1; $as46 < $as45.length; $as46++) {
    let $as47 = $as45[$as46].slice(0, 2600);
    let $as48 = $as47.match(/href=["'](?:https?:)?\/\/[^"']*?\/zh\/([A-Za-z0-9\-]+)_content\/(\d+)\/([^"'\/?#]+?)\.html/i);
    if (!$as48) $as48 = $as47.match(/href=["']\/?zh\/([A-Za-z0-9\-]+)_content\/(\d+)\/([^"'\/?#]+?)\.html/i);
    if (!$as48) continue;
    let $as49 = $as48[1] + "_content/" + $as48[2] + "/" + $as48[3];
    if ($as44[$as49]) continue;
    $as44[$as49] = 1;
    let $as50 = "";
    let $as51 = $as47.match(/<h3[^>]*>[\s\S]{0,200}?<a[^>]*>([\s\S]{1,400}?)<\/a>/i);
    if (!$as51) $as51 = $as47.match(/<h3[^>]*>([\s\S]{1,400}?)<\/h3>/i);
    if ($as51) $as50 = unesc($as51[1]);
    if (!$as50) $as50 = $as48[3].replace(/-/g, " ");
    let $as52 = "";
    let $as53 = $as47.match(/<img[^>]*>/i);
    if ($as53) {
      let $as54 = $as53[0].match(/(?:data-original|data-src|src)=['"]([^'"]+)['"]/i);
      if ($as54) $as52 = abs(st, $as54[1]);
    }
    $as43.push({
      id: host.dramaId($as49),
      source: host.source,
      sourceId: $as49,
      title: $as50,
      name: $as50,
      cover: $as52,
      coverUrl: $as52,
      channelName: "\u6F6E\u6D41AV",
      totalEpisode: 1,
      episodeCount: 1
    });
  }
  return $as43;
}
function lastPage(html, prefix) {
  let $as55 = 1;
  let $as56 = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let $as57 = new RegExp($as56 + "/(\\d+)\\.html", "gi");
  let $as58;
  while ($as58 = $as57.exec(String(html || ""))) {
    let $as59 = Number($as58[1]);
    if ($as59 > $as55) $as55 = $as59;
  }
  return $as55;
}
function ldInfo(html) {
  let $as60 = String(html || "").match(/<script[^>]*type=['"]application\/ld\+json['"][^>]*>([\s\S]*?)<\/script>/i);
  if (!$as60) return {};
  try {
    let $as61 = JSON.parse($as60[1]);
    if (Array.isArray($as61)) {
      for (let $as62 = 0; $as62 < $as61.length; $as62++) {
        if ($as61[$as62] && $as61[$as62].name) return $as61[$as62];
      }
      return $as61[0] || {};
    }
    return $as61 || {};
  } catch ($as63) {
    return {};
  }
}
function metaField(html, label) {
  let $as64 = new RegExp(label + "[\\s\\S]{0,80}?<[^>]+>([^<]{1,80})<\\/a>|" + label + "[\\s\\S]{0,40}?[:\uFF1A]\\s*([^<\\n]{1,80})", "i");
  let $as65 = String(html || "").match($as64);
  return $as65 ? unesc($as65[1] || $as65[2] || "") : "";
}
function parseConsts(html) {
  let $as66 = String(html || "");
  let $as67 = {
    key: "0123456789abcdef",
    iv: "0123456789abcdef",
    base: 11,
    xor: 18
  };
  let $as68 = $as66.match(/argdeqweqweqwe\s*=\s*['"]([0-9a-f]{16})['"]/i) || $as66.match(/hdddedd252\s*=\s*['"]([0-9a-f]{16})['"]/i);
  let $as69 = $as66.match(/hdddedg252\s*=\s*['"]([0-9a-f]{16})['"]/i) || $as66.match(/argdeqweqweqww\s*=\s*['"]([0-9a-f]{16})['"]/i);
  let $as70 = $as66.match(/hcdeedg252\s*=\s*(\d+)/i);
  let $as71 = $as66.match(/hadeedg252\s*=\s*(\d+)/i);
  if ($as68) $as67.key = $as68[1];
  if ($as69) $as67.iv = $as69[1];
  if ($as70) $as67.base = Number($as70[1]);
  if ($as71) $as67.xor = Number($as71[1]);
  if ($as67.base > 25) $as67.base = $as67.base % 25;
  if ($as67.base < 2) $as67.base = 11;
  return $as67;
}
function parseMvarr(html) {
  let $as72 = String(html || "");
  let $as73 = [];
  let $as74 = {};
  let $as75 = /mvarr\[(['"]?)([\w.]+)\1\]\s*=\s*\[([\s\S]*?)\];/g;
  let $as76;
  while ($as76 = $as75.exec($as72)) {
    let $as78 = $as76[2];
    if ($as74[$as78]) continue;
    let $as79 = ($as76[3] || "").trim();
    if (!$as79) continue;
    let $as80 = "";
    let $as81 = /['"]([0-9A-Za-z+/=]{16,})['"]/g;
    let $as82;
    while ($as82 = $as81.exec($as79)) {
      if (/^[0-9A-Za-z]+$/.test($as82[1]) && $as82[1].length >= 20) {
        if (!$as80 || $as82[1].length > $as80.length) $as80 = $as82[1];
      }
    }
    if (!$as80) continue;
    $as74[$as78] = 1;
    let $as83 = 720;
    if (/1080/.test($as78) || /1080/.test($as79)) $as83 = 1080;else if (/480/.test($as78)) $as83 = 480;
    $as73.push({
      key: $as78,
      enc: $as80,
      res: $as83
    });
  }
  let $as77 = /mvarr\[(['"]?)([\w.]+)\1\]\s*=\s*\{([\s\S]*?)\};/g;
  while ($as76 = $as77.exec($as72)) {
    let $as84 = $as76[2];
    if ($as74[$as84]) continue;
    let $as85 = $as76[3] || "";
    let $as86 = "";
    let $as87 = /['"]([0-9A-Za-z+/=]{16,})['"]/g;
    let $as88;
    while ($as88 = $as87.exec($as85)) {
      if (/^[0-9A-Za-z]+$/.test($as88[1]) && $as88[1].length >= 20) {
        $as86 = $as88[1];
        break;
      }
    }
    if (!$as86) continue;
    $as74[$as84] = 1;
    let $as89 = $as85.match(/numresolution=(\d+)/);
    $as73.push({
      key: $as84,
      enc: $as86,
      res: $as89 ? Number($as89[1]) : 1080
    });
  }
  return $as73;
}
function parseQualityHints(html) {
  let $as90 = String(html || "");
  let $as91 = [];
  let $as92 = {};
  let $as93 = /jfun_show_vfcz_(\d+)p\s*\(\)\s*\{[^}]*jfun_show_mvinnerHTML\(\s*['"]([\w.]+)['"]\s*\)/gi;
  let $as94;
  while ($as94 = $as93.exec($as90)) {
    let $as95 = Number($as94[1]);
    let $as96 = $as94[2];
    if ($as92[$as96]) continue;
    $as92[$as96] = 1;
    $as91.push({
      key: $as96,
      res: $as95,
      enc: ""
    });
  }
  $as91.sort((a, b) => b.res - a.res);
  return $as91;
}
function decrypto(enc, base, xor) {
  base = 25 >= base ? base : base % 25;
  if (base < 2) base = 11;
  let $as97 = String.fromCharCode(base + 97);
  let $as98 = String(enc).split($as97);
  let $as99 = "";
  for (let $as100 = 0; $as100 < $as98.length; $as100++) {
    let $as101 = parseInt($as98[$as100], base);
    if (!isFinite($as101)) return "";
    let $as102 = ($as101 ^ xor) & 255;
    if ($as102 < 32 || $as102 > 126) return "";
    $as99 += String.fromCharCode($as102);
  }
  return $as99;
}
function decodePlayId(enc, consts) {
  let $as103 = [];
  let $as104 = decrypto(enc, consts.base, consts.xor);
  if ($as104 && /^[A-Za-z0-9+/]+={0,2}$/.test($as104)) $as103.push($as104);
  for (let $as107 = 2; $as107 <= 25; $as107++) {
    for (let $as108 = 0; $as108 <= 32; $as108++) {
      let $as109 = decrypto(enc, $as107, $as108);
      if ($as109 && $as109.length >= 16 && /^[A-Za-z0-9+/]+={0,2}$/.test($as109) && $as103.indexOf($as109) < 0) {
        $as103.push($as109);
        if ($as103.length >= 12) break;
      }
    }
    if ($as103.length >= 12) break;
  }
  let $as105 = host.utf8Encode(consts.key);
  let $as106 = host.utf8Encode(consts.iv);
  for (let $as110 = 0; $as110 < $as103.length; $as110++) {
    try {
      let $as111 = host.base64Decode($as103[$as110]);
      let $as112 = host.aesCbcDecrypt($as105, $as106, $as111);
      let $as113 = Array.from($as112);
      if ($as113.length) {
        let $as116 = $as113[$as113.length - 1];
        if ($as116 > 0 && $as116 <= 16 && $as116 <= $as113.length) $as113.length -= $as116;
      }
      let $as114 = host.utf8Decode(new Uint8Array($as113));
      let $as115 = String($as114 || "").replace(/[^A-Za-z0-9\-_.]/g, "");
      if ($as115.length >= 12) return $as115;
    } catch ($as117) {}
  }
  throw new Error("\u64AD\u653E\u5730\u5740\u89E3\u5BC6\u5931\u8D25");
}
function parseSources(st, html) {
  let $as118 = String(html || "");
  let $as119 = [];
  let $as120 = {};
  let $as121 = /src:\s*['"]([^'"]+?\.(?:m3u8|mp4)[^'"]*)['"]\s*(?:,\s*type:\s*['"][^'"]*['"]\s*)?(?:,\s*size:\s*(\d+))?/gi;
  let $as122;
  while ($as122 = $as121.exec($as118)) {
    if ($as120[$as122[1]]) continue;
    $as120[$as122[1]] = 1;
    $as119.push({
      url: abs(st, $as122[1]),
      size: $as122[2] ? Number($as122[2]) : 0
    });
  }
  if (!$as119.length) {
    let $as123 = /(https?:\/\/[^'"\s<>]+?\.(?:m3u8|mp4)[^'"\s<>]*)/gi;
    while ($as122 = $as123.exec($as118)) {
      if ($as120[$as122[1]]) continue;
      $as120[$as122[1]] = 1;
      $as119.push({
        url: $as122[1],
        size: 0
      });
    }
  }
  return $as119;
}
function sourceIdFromTask(task) {
  let $as124 = host.source + ":";
  let $as125 = "";
  if (task && task.dramaId && String(task.dramaId).indexOf($as124) === 0) {
    $as125 = String(task.dramaId).slice($as124.length).trim();
  }
  if (!$as125 && task && task.chapter && task.chapter.videoUrl) {
    let $as126 = String(task.chapter.videoUrl);
    let $as127 = $as126.indexOf("|");
    $as125 = $as127 > 0 ? $as126.slice(0, $as127) : $as126;
  }
  return String($as125 || "").replace(/^\/+|\/+$/g, "").replace(/\.html$/, "");
}
function lineKeyFromTask(task) {
  if (task && task.chapter && task.chapter.videoUrl) {
    let $as128 = String(task.chapter.videoUrl);
    let $as129 = $as128.indexOf("|");
    if ($as129 > 0) return $as128.slice($as129 + 1);
  }
  return "";
}
function validCategory(category) {
  if (!category || category === "" || category === "home" || category === "all") return true;
  return $as1.some(c => c.id === category);
}
function categoryNames(html) {
  let $as130 = {};
  let $as131 = /<a[^>]+href=["'][^"']*?\/zh\/([A-Za-z0-9\-]+)_random\/all\/index\.html["'][^>]*>([\s\S]{0,120}?)<\/a>/gi;
  let $as132;
  while ($as132 = $as131.exec(String(html || ""))) {
    let $as133 = $as132[1];
    if ($as130[$as133]) continue;
    let $as134 = unesc($as132[2]).split(/[,，、]/)[0].trim();
    if ($as134) $as130[$as133] = $as134;
  }
  return $as130;
}
function categories(force) {
  if (!force) {
    try {
      let $as137 = JSON.parse(host.cacheGet("categories") || "null");
      if (Array.isArray($as137) && $as137.length) return $as137;
    } catch ($as138) {}
  }
  let $as135 = {};
  try {
    let $as139 = loadState();
    $as135 = categoryNames(getHtml($as139, listUrl("chinese", 1), $as139.site + "/", 1));
  } catch ($as140) {
    $as135 = {};
  }
  let $as136 = $as1.map(c => ({
    id: c.id,
    name: $as135[c.id] || c.id
  }));
  try {
    host.cacheSet("categories", JSON.stringify($as136), 12 * 60 * 60 * 1e3);
  } catch ($as141) {}
  return $as136;
}
function catalogPage(page, category) {
  let $as142 = loadState();
  page = Math.max(1, Number(page) || 1);
  let $as143 = String(category || "chinese").trim();
  if (!validCategory($as143) || $as143 === "home" || $as143 === "all") $as143 = "chinese";
  let $as144 = getHtml($as142, listUrl($as143, page), $as142.site + "/", 1);
  let $as145 = parseList($as142, $as144);
  let $as146 = lastPage($as144, "_list/all");
  return {
    items: $as145,
    page,
    hasMore: page < $as146,
    totalPage: $as146
  };
}
function search(page, query) {
  let $as147 = loadState();
  page = Math.max(1, Number(page) || 1);
  let $as148 = String(query || "").trim();
  if (!$as148) return {
    items: [],
    page: 1,
    hasMore: false
  };
  let $as149 = encodeURIComponent($as148).replace(/%20/g, "+");
  let $as150 = "/zh/fc_search/all/" + $as149 + "/" + page + ".html";
  let $as151 = getHtml($as147, $as150, $as147.site + "/", 1);
  let $as152 = parseList($as147, $as151);
  let $as153 = lastPage($as151, "fc_search/all/" + $as149);
  return {
    items: $as152,
    page,
    hasMore: page < $as153,
    totalPage: $as153
  };
}
function detail(sourceId) {
  let $as154 = loadState();
  let $as155 = String(sourceId || "").replace(/^\/+|\/+$/g, "").replace(/\.html$/, "");
  if (!$as155) throw new Error("\u7F3A\u5C11\u5F71\u7247 id");
  let $as156 = $as154.site + "/zh/" + $as155 + ".html";
  let $as157 = getHtml($as154, "/zh/" + $as155 + ".html", $as154.site + "/", 1);
  let $as158 = ldInfo($as157);
  let $as159 = unesc($as158.name || "");
  if (!$as159) {
    let $as169 = $as157.match(/<h1[^>]*>([\s\S]{1,300}?)<\/h1>/i);
    $as159 = unesc($as169 ? $as169[1] : $as155.split("/").pop());
  }
  let $as160 = abs($as154, $as158.thumbnailUrl || "");
  let $as161 = metaField($as157, "\u756A\u865F") || "";
  let $as162 = [];
  if ($as158.description) $as162.push(unesc($as158.description));
  let $as163 = metaField($as157, "\u767C\u884C\u5546");
  let $as164 = metaField($as157, "\u88FD\u4F5C\u5546");
  if ($as163 && $as163 !== "\u672A\u77E5") $as162.push("\u767C\u884C\u5546\uFF1A" + $as163);
  if ($as164 && $as164 !== "\u672A\u77E5") $as162.push("\u88FD\u4F5C\u5546\uFF1A" + $as164);
  let $as165 = parseMvarr($as157);
  let $as166 = $as165.some(function (l) {
    return l && l.enc;
  });
  let $as167 = parseQualityHints($as157);
  if (!$as166) {
    if ($as167.length > 0) {
      $as162.unshift("\u7AD9\u65B9\u9875\u9762\u6709\u753B\u8D28\u6309\u94AE\uFF08" + $as167.map(h => h.res + "P").join("/") + "\uFF09\uFF0C\u4F46\u672A\u4E0B\u53D1\u64AD\u653E\u5BC6\u6587\uFF08mvarr \u4E3A\u7A7A\uFF09\uFF0C\u5F53\u524D\u65E0\u6CD5\u5728\u7EBF\u64AD\u653E\u3002");
    } else {
      $as162.unshift("\u7AD9\u65B9\u672A\u4E0B\u53D1\u64AD\u653E\u5BC6\u6587\uFF0C\u5F53\u524D\u65E0\u6CD5\u5728\u7EBF\u64AD\u653E\u3002");
    }
  }
  let $as168 = [{
    id: host.chapterId($as155, "1"),
    source: host.source,
    title: "\u6B63\u7247",
    name: "\u6B63\u7247",
    currentEpisode: 1,
    episode: 1,
    // 不按画质拆集；取流时在 resolveMedia 里自动选最高画质
    videoUrl: $as155 + "|" + ($as166 ? "auto" : "nosource"),
    referer: $as156,
    pageUrl: $as156
  }];
  return {
    drama: {
      id: host.dramaId($as155),
      source: host.source,
      sourceId: $as155,
      title: $as159,
      name: $as159,
      cover: $as160,
      coverUrl: $as160,
      intro: $as162.join("\n"),
      desc: $as162.join("\n"),
      remark: $as161,
      channelName: "\u6F6E\u6D41AV",
      totalEpisode: 1,
      episodeCount: 1
    },
    chapters: $as168
  };
}
function resolveMedia(task) {
  let $as170 = loadState();
  let $as171 = sourceIdFromTask(task);
  let $as172 = lineKeyFromTask(task);
  if (!$as171) throw new Error("\u64AD\u653E\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u8FD4\u56DE\u8BE6\u60C5\u9875\u91CD\u8BD5");
  if ($as172 === "nosource") {
    throw new Error("\u8BE5\u6761\u76EE\u6CA1\u6709\u53EF\u7528\u7247\u6E90\uFF08\u7AD9\u65B9\u672A\u4E0B\u53D1\u64AD\u653E\u5BC6\u6587\uFF09");
  }
  let $as173 = $as170.site + "/zh/" + $as171 + ".html";
  let $as174 = getHtml($as170, "/zh/" + $as171 + ".html", $as173, 1);
  let $as175 = parseMvarr($as174).filter(function (l) {
    return l && l.enc;
  });
  if (!$as175.length) {
    let $as181 = parseQualityHints($as174);
    if ($as181.length > 0) {
      throw new Error("\u8BE6\u60C5\u9875\u6709\u753B\u8D28\u9009\u9879\uFF08" + $as181.map(h => h.res + "P").join("/") + "\uFF09\u4F46\u65E0\u64AD\u653E\u5BC6\u6587\uFF0C\u7AD9\u65B9\u5DF2\u5C4F\u853D\u53D6\u6D41\u6570\u636E");
    }
    throw new Error("\u8BE5\u6761\u76EE\u6CA1\u6709\u53EF\u7528\u7247\u6E90\uFF08\u8BE6\u60C5\u9875\u65E0\u64AD\u653E\u5BC6\u6587\uFF09");
  }
  let $as176 = null;
  if ($as172 && $as172 !== "auto" && $as172 !== "nosource") {
    for (let $as182 = 0; $as182 < $as175.length; $as182++) {
      if ($as175[$as182].key === $as172) {
        $as176 = $as175[$as182];
        break;
      }
    }
  }
  if (!$as176) $as176 = $as175.slice().sort(function (a, b) {
    return b.res - a.res;
  })[0];
  if (!$as176 || !$as176.enc) {
    throw new Error("\u8BE5\u7EBF\u8DEF\u7F3A\u5C11\u64AD\u653E\u5BC6\u6587\uFF0C\u65E0\u6CD5\u53D6\u6D41");
  }
  let $as177 = parseConsts($as174);
  let $as178 = decodePlayId($as176.enc, $as177);
  let $as179 = "/js/player/play.php?numresolution=" + ($as176.res || 720) + "&id=" + encodeURIComponent($as178);
  let $as180 = "";
  for (let $as183 = 0; $as183 < 2; $as183++) {
    if ($as183 > 0) switchSite($as170);
    let $as184 = $as170.site + "/zh/" + $as171 + ".html";
    try {
      let $as185 = host.fetch({
        url: $as170.site + $as179,
        method: "GET",
        headers: baseHeaders($as170, $as184),
        timeoutMs: 12e3,
        anyStatus: true,
        followRedirects: true,
        limit: 2 * 1024 * 1024
      });
      if ($as185 && $as185.headers) jarMerge($as170, $as185.headers["set-cookie"] || $as185.headers["Set-Cookie"] || "");
      if ($as185 && $as185.blocked) {
        $as180 = "\u62E6\u622A\u9875";
        continue;
      }
      let $as186 = String($as185 && $as185.body || "");
      if ($as186 && $as185 && $as185.status < 400) {
        let $as187 = parseSources($as170, $as186);
        if ($as187.length) {
          $as187.sort((a, b) => (b.size || 0) - (a.size || 0));
          let $as188 = $as187[0];
          if ($as188.url && /^https?:\/\//i.test($as188.url)) {
            saveState($as170);
            return host.prepareWebMedia({
              url: $as188.url,
              referer: $as184
            }, "\u6F6E\u6D41AV");
          }
        }
        $as180 = "\u64AD\u653E\u9875\u65E0\u5730\u5740";
      } else {
        $as180 = "HTTP " + ($as185 && $as185.status || "?");
      }
    } catch ($as189) {
      $as180 = String($as189 && $as189.message || $as189);
    }
  }
  throw new Error("\u64AD\u653E\u9875\u6CA1\u6709\u62FF\u5230\u5730\u5740" + ($as180 ? "\uFF08" + $as180 + "\uFF09" : ""));
}
module.exports = {
  validCategory,
  categories,
  catalogPage,
  search,
  detail,
  resolveMedia
};
