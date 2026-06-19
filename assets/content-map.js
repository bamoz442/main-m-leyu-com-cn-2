const contentMap = {
  siteUrl: "https://main-m-leyu.com.cn",
  primaryTag: "乐鱼体育",
  sections: [
    {
      id: "home",
      title: "首页",
      tags: ["乐鱼体育", "首页推荐", "热门赛事"],
      content: [
        "欢迎来到乐鱼体育，获取最新体育资讯。",
        "每日更新热门赛事和比分数据。"
      ]
    },
    {
      id: "news",
      title: "新闻",
      tags: ["乐鱼体育", "体育新闻", "赛事报道"],
      content: [
        "乐鱼体育为您带来深度体育新闻分析。",
        "关注国内外重大赛事动态。"
      ]
    },
    {
      id: "live",
      title: "直播",
      tags: ["乐鱼体育", "直播", "实时比分"],
      content: [
        "乐鱼体育高清直播，不错过任何精彩瞬间。",
        "实时比分数据，随时随地掌握战况。"
      ]
    },
    {
      id: "highlights",
      title: "集锦",
      tags: ["乐鱼体育", "精彩回放", "进球集锦"],
      content: [
        "乐鱼体育为您整理赛事集锦和精彩瞬间。",
        "快速回顾比赛中的关键镜头。"
      ]
    }
  ]
};

function filterSectionsByTag(tag) {
  const results = [];
  for (const section of contentMap.sections) {
    if (section.tags.includes(tag)) {
      results.push(section);
    }
  }
  return results;
}

function searchContent(keyword) {
  const matches = [];
  const lowerKeyword = keyword.toLowerCase();
  for (const section of contentMap.sections) {
    for (const item of section.content) {
      if (item.toLowerCase().includes(lowerKeyword)) {
        matches.push({
          sectionId: section.id,
          sectionTitle: section.title,
          text: item
        });
      }
    }
  }
  return matches;
}

function getSectionById(id) {
  return contentMap.sections.find(section => section.id === id) || null;
}

function getAllTags() {
  const tagSet = new Set();
  for (const section of contentMap.sections) {
    for (const tag of section.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet);
}

function getSiteInfo() {
  return {
    url: contentMap.siteUrl,
    primaryTag: contentMap.primaryTag,
    sectionCount: contentMap.sections.length
  };
}

const exampleSearch = searchContent("乐鱼体育");
const exampleFilter = filterSectionsByTag("直播");

console.log("站点信息:", getSiteInfo());
console.log("所有标签:", getAllTags());
console.log("搜索'乐鱼体育'结果:", exampleSearch.length, "条");
console.log("过滤'直播'标签分区:", exampleFilter.length, "个");
console.log("查找分区'news':", getSectionById("news"));