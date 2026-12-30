import crypto from 'crypto';

/** 蓝前蓝前的 B 站 UID 与空间信息（归档页数据来源） */
export const BILI_MID = 26852186;
export const BILI_UP_NAME = '蓝前蓝前';
export const BILI_SPACE_URL = 'https://space.bilibili.com/26852186/dynamic';
export const BILI_PAGE_SIZE = 30;

export type BiliVideo = {
  slug: string;
  bvid: string;
  title: string;
  date: string;
  description: string;
  cover: string;
  tags: string[];
  url: string;
  duration: string;
  play: number;
  publishedAt: number;
};

export type BiliVideoPage = {
  items: BiliVideo[];
  total: number;
  pn: number;
  ps: number;
};

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

const MIXIN_KEY_ENC_TAB = [
  46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35, 27, 43, 5, 49, 33, 9, 42, 19, 29, 28, 14, 39,
  12, 38, 41, 13, 37, 48, 7, 16, 24, 55, 40, 61, 26, 17, 0, 1, 60, 51, 30, 4, 22, 25, 54, 21, 56, 59, 6, 63,
  57, 62, 11, 36, 20, 34, 44, 52,
];

function baseHeaders(): Record<string, string> {
  return {
    'User-Agent': UA,
    Referer: `https://space.bilibili.com/${BILI_MID}/dynamic`,
    Origin: 'https://space.bilibili.com',
    Accept: 'application/json, text/plain, */*',
    'Accept-Language': 'zh-CN,zh;q=0.9',
  };
}

let cachedKeys: { imgKey: string; subKey: string; expireAt: number } | null = null;

async function getWbiKeys(): Promise<{ imgKey: string; subKey: string }> {
  if (cachedKeys && cachedKeys.expireAt > Date.now()) {
    return { imgKey: cachedKeys.imgKey, subKey: cachedKeys.subKey };
  }
  const res = await fetch('https://api.bilibili.com/x/web-interface/nav', {
    headers: baseHeaders(),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`bilibili nav HTTP ${res.status}`);
  const json = await res.json();
  const wbi = json?.data?.wbi_img;
  if (!wbi?.img_url || !wbi?.sub_url) throw new Error('bilibili nav missing wbi_img');
  const imgKey = String(wbi.img_url).split('/').pop()!.split('.')[0];
  const subKey = String(wbi.sub_url).split('/').pop()!.split('.')[0];
  cachedKeys = { imgKey, subKey, expireAt: Date.now() + 55 * 60 * 1000 };
  return { imgKey, subKey };
}

function signWbi(params: Record<string, string | number>, imgKey: string, subKey: string): string {
  const raw = imgKey + subKey;
  const mixinKey = MIXIN_KEY_ENC_TAB.map((i) => raw[i] ?? '').join('').slice(0, 32);
  const withTs: Record<string, string> = { wts: String(Math.floor(Date.now() / 1000)) };
  for (const [k, v] of Object.entries(params)) withTs[k] = String(v);
  const filtered = Object.keys(withTs)
    .sort()
    .reduce<Record<string, string>>((acc, key) => {
      acc[key] = withTs[key].replace(/[!'()*]/g, '');
      return acc;
    }, {});
  const query = new URLSearchParams(filtered).toString();
  const wRid = crypto.createHash('md5').update(query + mixinKey).digest('hex');
  return `${query}&w_rid=${wRid}`;
}

/** 北京时间 YYYY-MM-DD */
function formatDate(ts: number): string {
  const d = new Date((ts + 8 * 3600) * 1000);
  return d.toISOString().slice(0, 10);
}

function buildVideo(input: {
  bvid: string;
  title: string;
  pic: string;
  created: number;
  length: string;
  play: number;
  comment?: number;
  danmaku?: number;
}): BiliVideo {
  const { bvid, title, created, length, play } = input;
  const pic = input.pic.replace(/^http:\/\//, 'https://');
  const cover = pic ? `${pic}@640w_360h_1c.webp` : '';
  const date = created ? formatDate(created) : '';
  const year = date ? `${date.slice(0, 4)}年` : '未分类';
  const parts: string[] = [];
  if (length) parts.push(`时长 ${length}`);
  parts.push(`播放 ${play.toLocaleString('zh-CN')}`);
  if (typeof input.comment === 'number') parts.push(`评论 ${input.comment.toLocaleString('zh-CN')}`);
  else if (typeof input.danmaku === 'number') parts.push(`弹幕 ${input.danmaku.toLocaleString('zh-CN')}`);
  return {
    slug: bvid,
    bvid,
    title: title || '无标题',
    date,
    description: parts.join(' · '),
    cover,
    tags: [year],
    url: `https://www.bilibili.com/video/${bvid}`,
    duration: length,
    play,
    publishedAt: created,
  };
}

/** 把「投稿列表」接口（arc/search）返回的单条数据转换成归档卡片 */
export function mapBiliItem(raw: any): BiliVideo {
  return buildVideo({
    bvid: String(raw?.bvid || ''),
    title: String(raw?.title || '无标题'),
    pic: String(raw?.pic || ''),
    created: Number(raw?.created) || 0,
    length: String(raw?.length || ''),
    play: Number(raw?.play) || 0,
    comment: Number(raw?.comment) || 0,
  });
}

/** 把「空间动态」接口返回的单条视频投稿转换成归档卡片 */
export function mapBiliDynamicItem(item: any): BiliVideo | null {
  if (item?.type !== 'DYNAMIC_TYPE_AV') return null;
  const author = item?.modules?.module_author;
  const archive = item?.modules?.module_dynamic?.major?.archive;
  if (!archive?.bvid) return null;
  const stat = archive?.stat || {};
  return buildVideo({
    bvid: String(archive.bvid),
    title: String(archive.title || '无标题'),
    pic: String(archive.cover || ''),
    created: Number(author?.pub_ts) || 0,
    length: String(archive.duration_text || ''),
    play: Number(stat.play) || 0,
    danmaku: Number(stat.danmaku) || 0,
  });
}

/** 获取 UP 主投稿列表（WBI 签名接口，每页 30 条，pn 从 1 开始） */
export async function fetchBiliVideos(pn = 1, ps = BILI_PAGE_SIZE): Promise<BiliVideoPage> {
  const { imgKey, subKey } = await getWbiKeys();
  const params: Record<string, string | number> = {
    mid: BILI_MID,
    ps,
    pn,
    order: 'pubdate',
    platform: 'web',
    web_location: 1550101,
    dm_img_list: '[]',
    dm_img_str: 'V2ViR0wgMS4wIChPcGVuR0wgRVMgMi4wIENocm9taXVtKQ',
    dm_cover_img_str:
      'QU5HTEUgKEludGVsLCBJbnRlbChSKSBVSEQgR3JhcGhpY3MgNjMwICgweDAwMDAzRTlCKSBEaXJlY3QzRDExIHZzXzVfMCBwc181XzAsIEQzRDExKUdvb2dsZSBJbmMuIChJbnRlbC',
    dm_img_inter: '{"ds":[],"wh":[0,0,0],"of":[0,0,0]}',
  };
  const qs = signWbi(params, imgKey, subKey);
  const res = await fetch(`https://api.bilibili.com/x/space/wbi/arc/search?${qs}`, {
    headers: baseHeaders(),
    next: { revalidate: 900 },
  });
  if (!res.ok) throw new Error(`bilibili arc search HTTP ${res.status}`);
  const json = await res.json();
  if (json?.code !== 0) throw new Error(`bilibili arc search code ${json?.code}: ${json?.message || ''}`);
  const vlist: any[] = json?.data?.list?.vlist || [];
  const total = Number(json?.data?.page?.count) || 0;
  return { items: vlist.map(mapBiliItem), total, pn, ps };
}

/**
 * 备用数据源：UP 主空间动态流的第一页（无需签名，风控较松）
 * 该接口返回最近 12 条动态，这里只保留其中的视频投稿
 */
export async function fetchBiliDynamicLatest(): Promise<{ items: BiliVideo[] }> {
  const url =
    `https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/space?offset=&host_mid=${BILI_MID}` +
    '&timezone_offset=-480&features=itemOpusStyle,listOnlyfans,opusBigCover,onlyfansVote,decorationCard,onlyfansAssetsV2,forwardListHidden,ugcDelete,onlyfansQaCard';
  const res = await fetch(url, { headers: baseHeaders(), next: { revalidate: 600 } });
  if (!res.ok) throw new Error(`bilibili dynamic HTTP ${res.status}`);
  const json = await res.json();
  if (json?.code !== 0) throw new Error(`bilibili dynamic code ${json?.code}: ${json?.message || ''}`);
  const items: BiliVideo[] = [];
  for (const it of json?.data?.items || []) {
    const mapped = mapBiliDynamicItem(it);
    if (mapped) items.push(mapped);
  }
  return { items };
}
