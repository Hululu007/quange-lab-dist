let $as0 = "https://www.mdzyapi.com/api.php/provide/vod/";
let $as1 = "\u9B54\u90FD\u8D44\u6E90";
let $as2 = 20;
let $as3 = /^[0-9]{1,12}$/;
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function text(value, limit) {
  if (value === null || value === void 0) {
    return "";
  }
  let $as4 = String(value).replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
  return limit && $as4.length > limit ? $as4.slice(0, limit) : $as4;
}
function https(url) {
  url = text(url);
  if (url.startsWith("//")) {
    return "https:" + url;
  }
  return url.replace(/^http:\/\//i, "https://");
}
function query(params) {
  return Object.keys(params).map(key => encodeURIComponent(key) + "=" + encodeURIComponent(String(params[key]))).join("&");
}
function api(params) {
  let $as5 = host.fetchText({
    url: $as0 + "?" + query(params),
    referer: ""
  });
  let $as6;
  try {
    $as6 = JSON.parse($as5.body);
  } catch ($as7) {
    throw new Error($as1 + "\u63A5\u53E3\u8FD4\u56DE\u683C\u5F0F\u65E0\u6548");
  }
  if (!isRecord($as6) || $as6.code !== void 0 && Number($as6.code) !== 1) {
    throw new Error($as1 + "\u63A5\u53E3\u8FD4\u56DE\u5931\u8D25");
  }
  return $as6;
}
function drama(row) {
  let $as8 = String(row.vod_id === void 0 ? "" : row.vod_id);
  let $as9 = text(row.vod_name, 200);
  if (!$as3.test($as8) || $as9 === "") {
    return null;
  }
  let $as10 = https(row.vod_pic);
  let $as11 = text(row.vod_content || row.vod_blurb, 4e3);
  let $as12 = [text(row.type_name, 24), text(row.vod_year, 8), text(row.vod_area, 24)].filter(Boolean);
  return {
    id: host.dramaId($as8),
    source: host.source,
    sourceId: $as8,
    title: $as9,
    name: $as9,
    cover: $as10,
    coverUrl: $as10,
    desc: $as11,
    intro: $as11,
    remark: text(row.vod_remarks, 64),
    categoryName: text(row.type_name, 32),
    tags: $as12
  };
}
function listPage(reply, page) {
  let $as13 = [];
  let $as14 = /* @__PURE__ */new Set();
  for (let $as16 of Array.isArray(reply.list) ? reply.list : []) {
    let $as17 = isRecord($as16) ? drama($as16) : null;
    if ($as17 !== null && !$as14.has($as17.sourceId)) {
      $as14.add($as17.sourceId);
      $as13.push($as17);
    }
  }
  let $as15 = Number(reply.pagecount) || 0;
  return {
    items: $as13,
    hasMore: $as15 > 0 ? page < $as15 : $as13.length >= $as2
  };
}
function playable(url) {
  return /^https?:\/\/[^\s]+\.(?:m3u8|mp4)(?:[?#][^\s]*)?$/i.test(url);
}
function playLines(row) {
  let $as18 = String(row.vod_play_from || "").split("$$$");
  let $as19 = String(row.vod_play_url || "").split("$$$");
  let $as20 = [];
  for (let $as21 = 0; $as21 < $as19.length; $as21++) {
    let $as22 = [];
    let $as23 = 0;
    $as19[$as21].split("#").forEach((part, index) => {
      let $as26 = part.lastIndexOf("$");
      let $as27 = text($as26 > 0 ? part.slice(0, $as26) : "", 64);
      let $as28 = https($as26 >= 0 ? part.slice($as26 + 1) : part);
      if (!playable($as28)) {
        return;
      }
      if (/\.m3u8/i.test($as28)) {
        $as23++;
      }
      $as22.push({
        name: $as27 || "\u7B2C" + (index + 1) + "\u96C6",
        url: $as28
      });
    });
    if ($as22.length === 0) {
      continue;
    }
    let $as24 = /m3u8/i.test(String($as18[$as21] || "")) ? 2 : 0;
    let $as25 = $as22.length * 2 + ($as23 === $as22.length ? 4 : $as23) + $as24;
    $as20.push({
      from: text($as18[$as21], 32),
      list: $as22,
      score: $as25
    });
  }
  $as20.sort((a, b) => b.score - a.score);
  return $as20;
}
function episodes(row) {
  let $as29 = playLines(row);
  return $as29.length > 0 ? $as29[0].list : [];
}
function detailRow(sourceId) {
  if (!$as3.test(sourceId)) {
    throw new Error($as1 + "\u5F71\u7247\u7F16\u53F7\u65E0\u6548");
  }
  let $as30 = api({
    ac: "videolist",
    ids: sourceId
  });
  let $as31 = Array.isArray($as30.list) ? $as30.list.find(entry => isRecord(entry) && String(entry.vod_id) === sourceId) : null;
  if (!$as31) {
    throw new Error($as1 + "\u5F71\u7247\u4E0D\u5B58\u5728");
  }
  return $as31;
}
module.exports = {
  validCategory(category) {
    return category === "" || $as3.test(category);
  },
  categories() {
    let $as32 = host.cacheGet("classes");
    if ($as32 !== null) {
      return JSON.parse($as32);
    }
    let $as33 = [{
      id: "",
      name: "\u6700\u65B0"
    }];
    try {
      let $as34 = api({
        ac: "list"
      });
      for (let $as35 of Array.isArray($as34.class) ? $as34.class : []) {
        let $as36 = String(isRecord($as35) ? $as35.type_id : "");
        let $as37 = text(isRecord($as35) ? $as35.type_name : "", 24);
        if ($as3.test($as36) && $as37 !== "" && $as33.length < 60) {
          $as33.push({
            id: $as36,
            name: $as37
          });
        }
      }
    } catch ($as38) {
      return $as33;
    }
    host.cacheSet("classes", JSON.stringify($as33), 3600);
    return $as33;
  },
  catalogPage(page, category) {
    let $as39 = {
      ac: "videolist",
      pg: page
    };
    if (category !== "" && $as3.test(category)) {
      $as39.t = category;
    }
    return listPage(api($as39), page);
  },
  search(page, keyword) {
    keyword = text(keyword, 64);
    if (keyword === "") {
      throw new Error($as1 + "\u641C\u7D22\u5173\u952E\u8BCD\u65E0\u6548");
    }
    return listPage(api({
      ac: "videolist",
      wd: keyword,
      pg: page
    }), page);
  },
  detail(sourceId) {
    sourceId = String(sourceId).trim();
    let $as40 = detailRow(sourceId);
    let $as41 = drama($as40);
    let $as42 = episodes($as40);
    if ($as41 === null || $as42.length === 0) {
      throw new Error($as1 + "\u8BE5\u7247\u6682\u65E0\u53EF\u76F4\u63A5\u64AD\u653E\u7684\u7EBF\u8DEF");
    }
    $as41.totalEpisode = String($as42.length);
    $as41.episodeCount = String($as42.length);
    let $as43 = $as42.map((entry, index) => ({
      id: host.chapterId(sourceId, "ep-" + (index + 1)),
      source: host.source,
      title: entry.name,
      currentEpisode: index + 1
    }));
    return {
      drama: $as41,
      chapters: $as43
    };
  },
  resolveMedia(task) {
    let $as44 = host.source + ":";
    let $as45 = task.dramaId.startsWith($as44) ? task.dramaId.slice($as44.length).trim() : "";
    let $as46 = host.chapterId($as45, "ep-");
    let $as47 = task.chapter.id.startsWith($as46) ? parseInt(task.chapter.id.slice($as46.length), 10) : NaN;
    let $as48 = playLines(detailRow($as45));
    let $as49 = $as48.length > 0 && $as47 >= 1 ? $as48[0].list[$as47 - 1] : null;
    if (!$as49) {
      throw new Error($as1 + "\u8BE5\u96C6\u64AD\u653E\u5730\u5740\u5DF2\u5931\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as50 = [];
    let $as51 = /* @__PURE__ */new Set();
    for (let $as53 = 0; $as53 < $as48.length; $as53++) {
      let $as54 = $as48[$as53].list[$as47 - 1];
      if (!$as54 || !$as54.url || $as51.has($as54.url)) {
        continue;
      }
      $as51.add($as54.url);
      let $as55 = /\.m3u8/i.test($as54.url) ? "HLS" : "MP4";
      let $as56 = $as48[$as53].from ? $as48[$as53].from + " \xB7 " + $as55 : "\u7EBF\u8DEF " + ($as50.length + 1) + " \xB7 " + $as55;
      $as50.push({
        url: $as54.url,
        referer: "",
        label: $as56
      });
    }
    let $as52 = {
      url: $as49.url,
      referer: ""
    };
    if ($as50.length > 1) {
      $as52.variants = $as50;
    }
    return host.finishMedia($as52);
  }
};
