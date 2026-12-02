let $as0 = "https://www.jennyhow.com";
let $as1 = "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";
let $as2 = 24;
let $as3 = "\u97E9\u5C0F\u5708";
let $as4 = [{
  id: "1",
  name: "\u6700\u65B0\u97E9\u5267"
}, {
  id: "2",
  name: "\u97E9\u56FD\u7535\u5F71"
}, {
  id: "3",
  name: "\u97E9\u56FD\u7EFC\u827A"
}, {
  id: "4",
  name: "\u97E9\u56FD\u52A8\u6F2B"
}];
let $as5 = new RegExp('<a href="\\/hanxiaoquan\\/(\\d+)\\.html"[^>]*title="([^"]*)"[^>]*class="module-item-pic"', "gis");
let $as6 = new RegExp('<img[^>]*data-src="([^"]+)"', "is");
let $as7 = new RegExp('<a href="\\/hanxiaoquan\\/\\d+\\.html"[^>]*class="module-item-title"[^>]*>([^<]*)<\\/a>', "is");
let $as8 = new RegExp('class="module-item-text"[^>]*>([^<]*)<', "is");
let $as9 = /@[^@]{1,60}@/g;
let $as10 = new RegExp('<h1 class="page-title"[^>]*>(.*?)<\\/h1>', "is");
let $as11 = new RegExp('property="og:image"\\s+content="([^"]+)"', "is");
let $as12 = new RegExp('<div class="video-cover">.*?<img[^>]*data-src="([^"]+)"', "is");
let $as13 = new RegExp('<span class="video-info-itemtitle">([^<]*)<\\/span>\\s*<div class="video-info-item[^"]*">(.*?)<\\/div>', "gis");
let $as14 = new RegExp('href="#playlist(\\d+)"[^>]*>\\s*<i[^>]*><\\/i>\\s*([^<]+)', "gis");
let $as15 = new RegExp('<a title="([^"]*)" href="(\\/play\\/\\d+-\\d+-\\d+\\.html)"', "gis");
let $as16 = new RegExp(`var\\s+now\\s*=\\s*["']([^"']+)["']`, "is");
let $as17 = /https?:\/\/[^"'\s<>\\]+\.(?:m3u8|mp4)(?:\?[^"'\s<>\\]*)?/i;
let $as18 = /document\.cookie="(idc_search_browser=[0-9a-f]+)/;
let $as19 = /<[^>]+>/g;
let $as20 = /(\d+)/;
let $as21 = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&apos;": "'",
  "&#39;": "'",
  "&nbsp;": " "
};
function truncate(text, limit) {
  let $as22 = text.trim();
  let $as23 = Array.from($as22);
  return $as23.length <= limit ? $as22 : $as23.slice(0, limit).join("") + "...";
}
function unescapeHtml(text) {
  for (let $as24 = 0; $as24 < 3; $as24++) {
    let $as25 = text.replace(/&(?:amp|lt|gt|quot|apos|#39|nbsp);/g, entity => $as21[entity]).replace(/&#x([0-9a-fA-F]+);/g, (entity, hex) => String.fromCodePoint(parseInt(hex, 16))).replace(/&#(\d+);/g, (entity, decimal) => String.fromCodePoint(parseInt(decimal, 10)));
    if ($as25 === text) {
      break;
    }
    text = $as25;
  }
  return text;
}
function clean(text) {
  if (!text) {
    return "";
  }
  return unescapeHtml(text.replace($as19, "")).replace(/　/g, " ").split(/\s+/).filter(Boolean).join(" ");
}
function validCategory(category) {
  if (category === "") {
    return true;
  }
  return category.length <= 8 && !/[|/\\\x00\r\n]/.test(category) && $as4.some(entry => entry.id === category);
}
function numericId(value) {
  let $as26 = value.trim();
  return /^\d{1,12}$/.test($as26) && parseInt($as26, 10) > 0;
}
function parseHttpUrl(raw) {
  let $as27;
  try {
    $as27 = host.parseUrl(raw);
  } catch ($as29) {
    return null;
  }
  let $as28 = $as27.scheme === "https" || $as27.scheme === "http";
  return $as28 && $as27.hostname !== "" && !$as27.userInfo ? $as27 : null;
}
function fixUrl(raw) {
  raw = raw.trim();
  if (raw === "") {
    return "";
  }
  if (raw.startsWith("//")) {
    raw = "https:" + raw;
  } else if (raw.startsWith("/")) {
    raw = $as0 + raw;
  }
  let $as30 = parseHttpUrl(raw);
  return $as30 ? $as30.href : "";
}
function playUrl(href) {
  href = href.trim();
  if (href === "") {
    return "";
  }
  if (!href.startsWith("http")) {
    href = $as0 + "/" + href.replace(/^\//, "");
  }
  let $as31 = parseHttpUrl(href);
  if (!$as31) {
    return "";
  }
  let $as32 = $as31.hostname.toLowerCase();
  if ($as32 !== "jennyhow.com" && $as32 !== "www.jennyhow.com") {
    return "";
  }
  if (!$as31.path.toLowerCase().endsWith(".html") || !$as31.path.includes("/play/")) {
    return "";
  }
  return $as31.href;
}
function get(path) {
  let $as33 = path.startsWith("http") ? path : $as0 + path;
  return host.fetchText({
    url: $as33,
    referer: $as0 + "/",
    userAgent: $as1
  }).body;
}
function parseCards(body) {
  let $as34 = [];
  let $as35 = /* @__PURE__ */new Set();
  for (let $as36 of body.matchAll($as5)) {
    let $as37 = $as36[1];
    let $as38 = clean($as36[2]);
    if (!numericId($as37) || $as35.has($as37)) {
      continue;
    }
    let $as39 = body.slice($as36.index + $as36[0].length, $as36.index + $as36[0].length + 600);
    let $as40 = $as39.match($as6);
    let $as41 = $as40 ? fixUrl($as40[1]) : "";
    let $as42 = $as39.match($as8);
    let $as43 = $as42 ? clean($as42[1]) : "";
    if ($as38 === "") {
      let $as44 = $as39.match($as7);
      $as38 = $as44 ? clean($as44[1]) : "";
    }
    if ($as38 === "") {
      continue;
    }
    $as35.add($as37);
    $as34.push({
      id: host.dramaId($as37),
      source: host.source,
      sourceId: $as37,
      title: truncate($as38, 512),
      name: truncate($as38, 512),
      cover: $as41,
      coverUrl: $as41,
      channelName: $as3,
      categoryName: "\u97E9\u5267",
      remark: truncate($as43, 64)
    });
    if ($as34.length > 500) {
      break;
    }
  }
  return $as34;
}
function pageCount(body, category, page, count) {
  let $as45 = new RegExp("/hxq/" + category + "-(\\d+)\\.html", "gis");
  let $as46 = page;
  for (let $as47 of body.matchAll($as45)) {
    let $as48 = parseInt($as47[1], 10);
    if ($as48 > $as46 && $as48 < 1e5) {
      $as46 = $as48;
    }
  }
  if ($as46 > page) {
    return $as46;
  }
  return count >= $as2 ? page + 1 : page;
}
function infoFields(body) {
  let $as49 = {};
  for (let $as50 of body.matchAll($as13)) {
    let $as51 = $as50[1].trim().replace(/：$/, "").trim();
    let $as52 = clean($as50[2]);
    if ($as51 !== "" && $as52 !== "" && !$as49[$as51]) {
      $as49[$as51] = $as52;
    }
  }
  return $as49;
}
function pickPlaylist(body, sourceId) {
  let $as53 = Array.from(new Set(Array.from(body.matchAll($as14), tab => tab[1]))).sort();
  if ($as53.length === 0) {
    $as53.push("");
  }
  let $as54 = [];
  for (let $as55 of $as53) {
    let $as56 = body;
    if ($as55 !== "") {
      let $as60 = 'id="playlist' + $as55 + '"';
      let $as61 = body.indexOf($as60);
      if ($as61 < 0) {
        continue;
      }
      $as56 = body.slice($as61 + $as60.length);
      let $as62 = $as56.indexOf('id="playlist');
      if ($as62 < 0) {
        $as62 = $as56.indexOf('class="module-footer"');
      }
      if ($as62 >= 0) {
        $as56 = $as56.slice(0, $as62);
      }
    }
    let $as57 = [];
    let $as58 = /* @__PURE__ */new Set();
    let $as59 = 0;
    for (let $as63 of $as56.matchAll($as15)) {
      $as59++;
      let $as64 = clean($as63[1]);
      let $as65 = playUrl($as63[2]);
      if ($as65 === "" || $as58.has($as65)) {
        continue;
      }
      $as58.add($as65);
      let $as66 = $as59;
      let $as67 = $as64.match($as20);
      if ($as67 && $as67[1].length <= 6) {
        let $as68 = parseInt($as67[1], 10);
        if ($as68 > 0 && $as68 <= 1e5) {
          $as66 = $as68;
        }
      }
      if ($as64 === "") {
        $as64 = "\u7B2C " + $as66 + " \u96C6";
      }
      $as57.push({
        id: host.chapterId(sourceId, $as65),
        source: host.source,
        title: truncate($as64, 128),
        currentEpisode: $as66,
        videoUrl: "hanxiaoquan-play://" + $as65,
        pageUrl: $as65,
        referer: $as0 + "/"
      });
    }
    if ($as57.length > $as54.length) {
      $as54 = $as57;
    }
  }
  if ($as54.length === 0) {
    throw new Error("\u97E9\u5C0F\u5708\u6682\u65E0\u53EF\u64AD\u653E\u5206\u96C6");
  }
  return $as54.sort((left, right) => left.currentEpisode - right.currentEpisode);
}
function search(page, query) {
  query = query.trim();
  if (query === "" || query.length > 256) {
    throw new Error("\u97E9\u5C0F\u5708\u641C\u7D22\u5173\u952E\u8BCD\u65E0\u6548");
  }
  if (page > 1) {
    return {
      items: [],
      hasMore: false
    };
  }
  let $as69 = $as0 + "/search.php?searchword=" + encodeURIComponent(query).replace(/%20/g, "+");
  let $as70 = get($as69);
  let $as71 = $as70.match($as18);
  if ($as71) {
    let $as72 = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    $as70 = host.fetchText({
      url: $as69 + "&_idc_pass=" + $as72,
      referer: $as69,
      userAgent: $as1,
      cookie: $as71[1],
      noCache: true
    }).body;
  }
  return {
    items: parseCards($as70),
    hasMore: false
  };
}
module.exports = {
  validCategory,
  search,
  categories() {
    return $as4;
  },
  catalogPage(page, category) {
    if (page < 1 || page > 1e5) {
      throw new Error("\u97E9\u5C0F\u5708\u76EE\u5F55\u9875\u7801\u65E0\u6548");
    }
    if (!validCategory(category)) {
      throw new Error("\u97E9\u5C0F\u5708\u5185\u5BB9\u5206\u7C7B\u65E0\u6548");
    }
    category = category || $as4[0].id;
    let $as73 = page > 1 ? "/hxq/" + category + "-" + page + ".html" : "/hxq/" + category + ".html";
    let $as74 = get($as73);
    let $as75 = parseCards($as74);
    if ($as75.length === 0) {
      return {
        items: [],
        hasMore: false
      };
    }
    return {
      items: $as75,
      hasMore: page < pageCount($as74, category, page, $as75.length)
    };
  },
  detail(sourceId) {
    if (!numericId(sourceId)) {
      throw new Error("\u97E9\u5C0F\u5708\u89C6\u9891 ID \u65E0\u6548");
    }
    let $as76 = get("/hanxiaoquan/" + sourceId + ".html");
    let $as77 = $as76.match($as10);
    let $as78 = $as77 ? clean($as77[1]) : "";
    if ($as78 === "") {
      throw new Error("\u97E9\u5C0F\u5708\u8BE6\u60C5\u7F3A\u5C11\u89C6\u9891\u540D\u79F0");
    }
    let $as79 = $as76.match($as11);
    let $as80 = $as79 ? fixUrl($as79[1]) : "";
    if ($as80 === "") {
      let $as87 = $as76.match($as12);
      $as80 = $as87 ? fixUrl($as87[1]) : "";
    }
    let $as81 = infoFields($as76);
    let $as82 = truncate(($as81["\u5267\u60C5"] || $as81["\u7B80\u4ECB"] || "").replace($as9, ""), 12e3);
    let $as83 = [];
    let $as84 = value => {
      value = value.trim();
      if (value !== "" && !$as83.includes(value) && Array.from(value).length <= 48 && $as83.length < 16) {
        $as83.push(value);
      }
    };
    if ($as81["\u4E0A\u6620"]) {
      $as84($as81["\u4E0A\u6620"] + "\u5E74");
    }
    if ($as81["\u5BFC\u6F14"]) {
      $as84("\u5BFC\u6F14 " + truncate($as81["\u5BFC\u6F14"], 32));
    }
    if ($as81["\u4E3B\u6F14"]) {
      $as84("\u4E3B\u6F14 " + truncate($as81["\u4E3B\u6F14"], 48));
    }
    let $as85 = pickPlaylist($as76, sourceId);
    let $as86 = {
      id: host.dramaId(sourceId),
      source: host.source,
      sourceId,
      title: truncate($as78, 512),
      name: truncate($as78, 512),
      desc: $as82,
      intro: $as82,
      cover: $as80,
      coverUrl: $as80,
      channelName: $as3,
      categoryName: "\u97E9\u5267",
      remark: truncate($as81["\u66F4\u65B0"] || $as81["\u72B6\u6001"] || "", 64),
      onlineDate: truncate($as81["\u66F4\u65B0"] || "", 32),
      tags: $as83,
      totalEpisode: $as85.length,
      episodeCount: $as85.length
    };
    return {
      drama: $as86,
      chapters: $as85
    };
  },
  resolveMedia(task) {
    let $as88 = host.source + ":";
    let $as89 = task.dramaId.startsWith($as88) ? task.dramaId.slice($as88.length).trim() : "";
    let $as90 = host.chapterId($as89, "");
    if (!numericId($as89) || !task.chapter.id.startsWith($as90)) {
      throw new Error("\u97E9\u5C0F\u5708\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as91 = task.chapter.id.slice($as90.length) || task.chapter.pageUrl || "";
    if (playUrl($as91) === "") {
      throw new Error("\u97E9\u5C0F\u5708\u64AD\u653E\u9875\u5730\u5740\u65E0\u6548");
    }
    let $as92 = get($as91);
    let $as93 = $as92.match($as16);
    let $as94 = $as93 ? $as93[1].trim() : "";
    if ($as94 === "") {
      let $as97 = $as92.match($as17);
      $as94 = $as97 ? $as97[0] : "";
    }
    if ($as94 === "") {
      throw new Error("\u97E9\u5C0F\u5708\u8BE5\u96C6\u6682\u65E0\u53EF\u7528\u64AD\u653E\u5730\u5740");
    }
    if ($as94.startsWith("//")) {
      $as94 = "https:" + $as94;
    }
    let $as95 = parseHttpUrl($as94.trim());
    if (!$as95) {
      throw new Error("\u97E9\u5C0F\u5708\u64AD\u653E\u5730\u5740\u65E0\u6548");
    }
    let $as96 = {
      url: $as94,
      referer: $as0 + "/"
    };
    return $as95.path.toLowerCase().endsWith(".m3u8") ? host.prepareWebMedia($as96, $as3) : $as96;
  }
};
