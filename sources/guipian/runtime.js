let $as0 = "https://guipianwu.com";
let $as1 = "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";
let $as2 = 24;
let $as3 = "\u9B3C\u7247\u7F51";
let $as4 = [{
  id: "3",
  name: "\u6050\u6016\u7247"
}, {
  id: "6",
  name: "\u5927\u9646\u9B3C\u7247"
}, {
  id: "7",
  name: "\u65E5\u97E9\u9B3C\u7247"
}, {
  id: "8",
  name: "\u6797\u6B63\u82F1\u9B3C\u7247"
}, {
  id: "9",
  name: "\u6E2F\u53F0\u9B3C\u7247"
}, {
  id: "10",
  name: "\u6CF0\u56FD\u9B3C\u7247"
}, {
  id: "11",
  name: "\u6B27\u7F8E\u9B3C\u7247"
}, {
  id: "31",
  name: "\u5267\u60C5\u7247"
}, {
  id: "12",
  name: "\u56FD\u4EA7\u5267"
}, {
  id: "13",
  name: "\u7F8E\u5267"
}, {
  id: "14",
  name: "\u97E9\u5267"
}, {
  id: "15",
  name: "\u65E5\u5267"
}, {
  id: "16",
  name: "\u6CF0\u5267"
}, {
  id: "17",
  name: "\u6E2F\u53F0\u5267"
}, {
  id: "18",
  name: "\u5176\u4ED6\u5267"
}, {
  id: "23",
  name: "\u65E5\u97E9\u52A8\u6F2B"
}, {
  id: "24",
  name: "\u56FD\u4EA7\u52A8\u6F2B"
}, {
  id: "25",
  name: "\u6B27\u7F8E\u52A8\u6F2B"
}, {
  id: "26",
  name: "\u6E2F\u53F0\u52A8\u6F2B"
}];
let $as5 = new RegExp('<ul class="row video-list video-film-list[^"]*">(.*?)<\\/ul>', "is");
let $as6 = new RegExp('<a class="video-link" href="\\/nv\\/(\\d+)\\.html"[^>]*title="([^"]*)"(.*?)<\\/a>', "gis");
let $as7 = new RegExp('data-(?:original|background)="([^"]+)"', "is");
let $as8 = new RegExp('<div class="video-duration">(.*?)<\\/div>', "is");
let $as9 = new RegExp('<h1 class="media-title[^"]*">(.*?)<\\/h1>', "is");
let $as10 = new RegExp("<title>(.*?)<\\/title>", "is");
let $as11 = new RegExp('<div class="detail-img"><img[^>]+src="([^"]+)"', "is");
let $as12 = new RegExp('<div class="detail-cover[^"]*"[^>]*data-original="([^"]+)"', "is");
let $as13 = new RegExp("\u7B80\u4ECB\uFF1A(.*?)<\\/li>", "is");
let $as14 = new RegExp("\u5E74\u4EFD\uFF1A<span>(.*?)<\\/span>", "is");
let $as15 = new RegExp("\u5BFC\u6F14\uFF1A(.*?)<\\/span>", "is");
let $as16 = new RegExp("\u4E3B\u6F14\uFF1A(.*?)<\\/span>", "is");
let $as17 = new RegExp("<a[^>]*>([^<]+)<\\/a>", "gis");
let $as18 = new RegExp("\u5730\u533A\uFF1A<span><a[^>]*>(.*?)<\\/a>", "is");
let $as19 = new RegExp("\u72B6\u6001\uFF1A(.*?)<\\/span>", "is");
let $as20 = new RegExp('<li class="swiper-slide ewave-tab[^"]*" data-target="#(ewave-playlist-\\d+)">([^<]+)<\\/li>', "gis");
let $as21 = new RegExp("<li><a title='([^']*)' href='([^']+)'", "gis");
let $as22 = new RegExp(`var\\s+now\\s*=\\s*["']([^"']+)["']`, "is");
let $as23 = /https?:\/\/[^"'\s<>\\]+\.(?:m3u8|mp4)(?:\?[^"'\s<>\\]*)?/i;
let $as24 = /(\d+)/;
let $as25 = new RegExp("<item>(.*?)<\\/item>", "gis");
let $as26 = new RegExp("<title>\\s*(?:<!\\[CDATA\\[)?(.*?)(?:\\]\\]>)?\\s*<\\/title>", "is");
let $as27 = new RegExp("\\/nv\\/(\\d+)\\.html", "is");
let $as28 = /<[^>]+>/g;
let $as29 = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&apos;": "'",
  "&#39;": "'",
  "&nbsp;": " "
};
function truncate(text, limit) {
  let $as30 = text.trim();
  let $as31 = Array.from($as30);
  return $as31.length <= limit ? $as30 : $as31.slice(0, limit).join("") + "...";
}
function unescapeHtml(text) {
  for (let $as32 = 0; $as32 < 3; $as32++) {
    let $as33 = text.replace(/&(?:amp|lt|gt|quot|apos|#39|nbsp);/g, entity => $as29[entity]).replace(/&#x([0-9a-fA-F]+);/g, (entity, hex) => String.fromCodePoint(parseInt(hex, 16))).replace(/&#(\d+);/g, (entity, decimal) => String.fromCodePoint(parseInt(decimal, 10)));
    if ($as33 === text) {
      break;
    }
    text = $as33;
  }
  return text;
}
function clean(text) {
  if (!text) {
    return "";
  }
  return unescapeHtml(text.replace($as28, "")).replace(/　/g, " ").split(/\s+/).filter(Boolean).join(" ");
}
function field(body, pattern) {
  let $as34 = body.match(pattern);
  return $as34 ? clean($as34[1]) : "";
}
function validCategory(category) {
  if (category === "") {
    return true;
  }
  return category.length <= 16 && !/[|/\\\x00\r\n]/.test(category) && $as4.some(entry => entry.id === category);
}
function numericId(value) {
  let $as35 = value.trim();
  return /^\d{1,12}$/.test($as35) && parseInt($as35, 10) > 0;
}
function parseHttpUrl(raw) {
  let $as36;
  try {
    $as36 = host.parseUrl(raw);
  } catch ($as38) {
    return null;
  }
  let $as37 = $as36.scheme === "https" || $as36.scheme === "http";
  return $as37 && $as36.hostname !== "" && !$as36.userInfo ? $as36 : null;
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
  let $as39 = parseHttpUrl(raw);
  return $as39 ? $as39.href : "";
}
function playUrl(href) {
  href = href.trim();
  if (href === "") {
    return "";
  }
  if (!href.startsWith("http")) {
    href = $as0 + "/" + href.replace(/^\//, "");
  }
  let $as40 = parseHttpUrl(href);
  if (!$as40) {
    return "";
  }
  let $as41 = $as40.hostname.toLowerCase();
  if ($as41 !== "guipianwu.com" && $as41 !== "www.guipianwu.com") {
    return "";
  }
  if (!$as40.path.toLowerCase().endsWith(".html") || !$as40.path.includes("/play/")) {
    return "";
  }
  return $as40.href;
}
function get(path) {
  let $as42 = path.startsWith("http") ? path : $as0 + path;
  return host.fetchText({
    url: $as42,
    referer: $as0 + "/",
    userAgent: $as1
  }).body;
}
function listedDrama(id, title, extra) {
  return Object.assign({
    id: host.dramaId(id),
    source: host.source,
    sourceId: id,
    title: truncate(title, 512),
    name: truncate(title, 512),
    channelName: $as3,
    categoryName: "\u5F71\u89C6"
  }, extra);
}
function parseCards(body) {
  let $as43 = body.match($as5);
  let $as44 = $as43 ? $as43[1] : body;
  let $as45 = [];
  let $as46 = /* @__PURE__ */new Set();
  for (let $as47 of $as44.matchAll($as6)) {
    let $as48 = $as47[1];
    if (!numericId($as48) || $as46.has($as48)) {
      continue;
    }
    let $as49 = clean($as47[2]);
    if ($as49 === "") {
      continue;
    }
    $as46.add($as48);
    let $as50 = $as47[3].match($as7);
    let $as51 = $as50 ? fixUrl($as50[1]) : "";
    $as45.push(listedDrama($as48, $as49, {
      cover: $as51,
      coverUrl: $as51,
      remark: truncate(field($as47[3], $as8), 64)
    }));
    if ($as45.length > 500) {
      break;
    }
  }
  return $as45;
}
function pageCount(body, category, page, count) {
  let $as52 = new RegExp("/list/" + category + "_(\\d+)\\.html", "gis");
  let $as53 = page;
  for (let $as54 of body.matchAll($as52)) {
    let $as55 = parseInt($as54[1], 10);
    if ($as55 > $as53 && $as55 < 1e5) {
      $as53 = $as55;
    }
  }
  if ($as53 > page) {
    return $as53;
  }
  return count >= $as2 ? page + 1 : page;
}
function actors(body) {
  let $as56 = body.match($as16);
  if (!$as56) {
    return "";
  }
  let $as57 = Array.from($as56[1].matchAll($as17), anchor => clean(anchor[1])).filter(Boolean);
  return $as57.length > 0 ? $as57.join(" ") : clean($as56[1]);
}
function tabPriority(name) {
  let $as58 = clean(name);
  if ($as58.includes("\u9AD8\u6E05")) return 5;
  if ($as58.includes("\u9B3C\u7247")) return 4;
  if ($as58.includes("\u91CF\u5B50")) return 3;
  if ($as58.includes("\u9AD8\u901F")) return 2;
  if ($as58.includes("\u767E\u5EA6")) return 1;
  return 2;
}
function pickPlaylist(body, sourceId) {
  let $as59 = Array.from(body.matchAll($as20));
  if ($as59.length === 0) {
    throw new Error("\u9B3C\u7247\u7F51\u672A\u627E\u5230\u53EF\u7528\u64AD\u653E\u7EBF\u8DEF");
  }
  let $as60 = [];
  let $as61 = -1;
  let $as62 = /* @__PURE__ */new Set();
  for (let $as63 of $as59) {
    let $as64 = $as63[1];
    let $as65 = tabPriority($as63[2]);
    if ($as62.has($as64)) {
      continue;
    }
    $as62.add($as64);
    let $as66 = 'id="' + $as64 + '"';
    let $as67 = body.indexOf($as66);
    if ($as67 < 0) {
      continue;
    }
    let $as68 = body.slice($as67 + $as66.length);
    let $as69 = $as68.indexOf('<div class="playlist-slide');
    if ($as69 < 0) {
      $as69 = $as68.indexOf("</section>");
    }
    if ($as69 >= 0) {
      $as68 = $as68.slice(0, $as69);
    }
    let $as70 = [];
    let $as71 = /* @__PURE__ */new Set();
    let $as72 = 0;
    for (let $as73 of $as68.matchAll($as21)) {
      $as72++;
      let $as74 = clean($as73[1]);
      let $as75 = playUrl($as73[2]);
      if ($as75 === "" || $as71.has($as75)) {
        continue;
      }
      $as71.add($as75);
      let $as76 = $as72;
      let $as77 = $as74.match($as24);
      if ($as77 && $as77[1].length <= 6) {
        let $as78 = parseInt($as77[1], 10);
        if ($as78 > 0 && $as78 <= 1e5) {
          $as76 = $as78;
        }
      }
      if ($as74 === "") {
        $as74 = "\u7B2C " + $as76 + " \u96C6";
      }
      $as70.push({
        id: host.chapterId(sourceId, $as75),
        source: host.source,
        title: truncate($as74, 128),
        currentEpisode: $as76,
        videoUrl: "guipian-play://" + $as75,
        pageUrl: $as75,
        referer: $as0 + "/"
      });
    }
    if ($as70.length > $as60.length || $as70.length === $as60.length && $as70.length > 0 && $as65 > $as61) {
      $as60 = $as70;
      $as61 = $as65;
    }
  }
  if ($as60.length === 0) {
    throw new Error("\u9B3C\u7247\u7F51\u7EBF\u8DEF\u6682\u65E0\u53EF\u64AD\u653E\u5206\u96C6");
  }
  return $as60.sort((left, right) => left.currentEpisode - right.currentEpisode);
}
module.exports = {
  validCategory,
  categories() {
    return $as4;
  },
  catalogPage(page, category) {
    if (page < 1 || page > 1e5) {
      throw new Error("\u9B3C\u7247\u7F51\u76EE\u5F55\u9875\u7801\u65E0\u6548");
    }
    if (!validCategory(category)) {
      throw new Error("\u9B3C\u7247\u7F51\u5185\u5BB9\u5206\u7C7B\u65E0\u6548");
    }
    category = category || $as4[0].id;
    let $as79 = page > 1 ? "/list/" + category + "_" + page + ".html" : "/list/" + category + ".html";
    let $as80 = get($as79);
    let $as81 = parseCards($as80);
    if ($as81.length === 0) {
      return {
        items: [],
        hasMore: false
      };
    }
    return {
      items: $as81,
      hasMore: page < pageCount($as80, category, page, $as81.length)
    };
  },
  search(page, query) {
    query = query.trim();
    if (query === "" || query.length > 256) {
      throw new Error("\u9B3C\u7247\u7F51\u641C\u7D22\u5173\u952E\u8BCD\u65E0\u6548");
    }
    if (page < 1 || page > 1e5) {
      throw new Error("\u9B3C\u7247\u7F51\u76EE\u5F55\u9875\u7801\u65E0\u6548");
    }
    let $as82 = query.toLowerCase();
    let $as83 = [];
    let $as84 = /* @__PURE__ */new Set();
    for (let $as87 of get("/xml/rss.xml").matchAll($as25)) {
      let $as88 = $as87[1].match($as26);
      let $as89 = $as87[1].match($as27);
      if (!$as88 || !$as89) {
        continue;
      }
      let $as90 = clean($as88[1]);
      let $as91 = $as89[1];
      if ($as90 === "" || !numericId($as91) || $as84.has($as91) || !$as90.toLowerCase().includes($as82)) {
        continue;
      }
      $as84.add($as91);
      $as83.push(listedDrama($as91, $as90, {}));
    }
    let $as85 = (page - 1) * $as2;
    let $as86 = Math.min($as85 + $as2, $as83.length);
    return {
      items: $as83.slice($as85, $as86),
      hasMore: $as86 < $as83.length
    };
  },
  detail(sourceId) {
    if (!numericId(sourceId)) {
      throw new Error("\u9B3C\u7247\u7F51\u89C6\u9891 ID \u65E0\u6548");
    }
    let $as92 = get("/nv/" + sourceId + ".html");
    let $as93 = field($as92, $as9);
    if ($as93 === "") {
      let $as105 = field($as92, $as10);
      if ($as105.includes("\u63D0\u793A\u4FE1\u606F") || $as105.includes("\u5F71\u7247\u4E0D\u5B58\u5728")) {
        throw new Error("\u9B3C\u7247\u7F51\u5F71\u7247\u4E0D\u5B58\u5728");
      }
      $as93 = $as105.replace(/《(.*?)》.*/, "$1").trim();
    }
    if ($as93 === "") {
      throw new Error("\u9B3C\u7247\u7F51\u8BE6\u60C5\u7F3A\u5C11\u89C6\u9891\u540D\u79F0");
    }
    let $as94 = $as92.match($as11);
    let $as95 = $as94 ? fixUrl($as94[1]) : "";
    if ($as95 === "") {
      let $as106 = $as92.match($as12);
      $as95 = $as106 ? fixUrl($as106[1]) : "";
    }
    let $as96 = truncate(field($as92, $as13), 12e3);
    let $as97 = field($as92, $as14);
    let $as98 = field($as92, $as15);
    let $as99 = field($as92, $as18);
    let $as100 = actors($as92);
    let $as101 = [];
    let $as102 = value => {
      value = value.trim();
      if (value !== "" && !$as101.includes(value) && Array.from(value).length <= 48 && $as101.length < 16) {
        $as101.push(value);
      }
    };
    if ($as97 !== "") {
      $as102($as97 + "\u5E74");
    }
    $as102($as99);
    if ($as98 !== "") {
      $as102("\u5BFC\u6F14 " + truncate($as98, 32));
    }
    if ($as100 !== "") {
      $as102("\u4E3B\u6F14 " + truncate($as100, 48));
    }
    let $as103 = pickPlaylist($as92, sourceId);
    let $as104 = listedDrama(sourceId, $as93, {
      desc: $as96,
      intro: $as96,
      cover: $as95,
      coverUrl: $as95,
      remark: truncate(field($as92, $as19), 64),
      tags: $as101,
      totalEpisode: $as103.length,
      episodeCount: $as103.length
    });
    return {
      drama: $as104,
      chapters: $as103
    };
  },
  resolveMedia(task) {
    let $as107 = host.source + ":";
    let $as108 = task.dramaId.startsWith($as107) ? task.dramaId.slice($as107.length).trim() : "";
    let $as109 = host.chapterId($as108, "");
    if (!numericId($as108) || !task.chapter.id.startsWith($as109)) {
      throw new Error("\u9B3C\u7247\u7F51\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as110 = task.chapter.id.slice($as109.length) || task.chapter.pageUrl || "";
    if (playUrl($as110) === "") {
      throw new Error("\u9B3C\u7247\u7F51\u64AD\u653E\u9875\u5730\u5740\u65E0\u6548");
    }
    let $as111 = get($as110);
    let $as112 = $as111.match($as22);
    let $as113 = $as112 ? $as112[1].trim() : "";
    if ($as113 === "") {
      let $as116 = $as111.match($as23);
      $as113 = $as116 ? $as116[0] : "";
    }
    if ($as113 === "") {
      throw new Error("\u9B3C\u7247\u7F51\u8BE5\u96C6\u6682\u65E0\u53EF\u7528\u64AD\u653E\u5730\u5740");
    }
    if ($as113.startsWith("//")) {
      $as113 = "https:" + $as113;
    }
    let $as114 = parseHttpUrl($as113.trim());
    if (!$as114) {
      throw new Error("\u9B3C\u7247\u7F51\u64AD\u653E\u5730\u5740\u65E0\u6548");
    }
    let $as115 = {
      url: $as113,
      referer: ""
    };
    return $as114.path.toLowerCase().endsWith(".m3u8") ? host.prepareWebMedia($as115, $as3) : $as115;
  }
};
