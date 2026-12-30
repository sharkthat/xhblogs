import { siteConfig } from '../../siteConfig';
import Navbar from '../../components/Navbar';
import PageTransition from '../../components/PageTransition';
import TimelineClient from '../../components/TimelineClient';
// 🌟 1. 引入 ToastProvider 喵！
import { ToastProvider } from '../../components/ToastProvider';
import { fetchBiliDynamicLatest, fetchBiliVideos, type BiliVideo } from '../../lib/bilibili';
import videoSnapshot from '../../data/bilibiliVideos.json';

// B 站投稿更新较频繁，归档页每 30 分钟重新生成一次
export const revalidate = 1800;

export const metadata = {
  title: "归档与探索 | " + siteConfig.title,
};

const PAGE_SIZE = 30;

/**
 * 获取蓝前蓝前在 B 站的最新投稿：
 * 1) 优先用投稿列表接口（一次 30 条）
 * 2) 被风控时改用空间动态流第一页（12 条视频）
 * 3) 都失败时回退到本地快照 data/bilibiliVideos.json
 */
async function loadVideos(): Promise<{ items: BiliVideo[]; total: number }> {
  const fallback = videoSnapshot as unknown as { items: BiliVideo[]; total: number };

  try {
    const first = await fetchBiliVideos(1, PAGE_SIZE);
    if (first.items.length) {
      return { items: first.items, total: first.total || first.items.length };
    }
  } catch (error) {
    console.error('读取 B 站投稿列表失败，尝试动态流:', error);
  }

  try {
    const latest = await fetchBiliDynamicLatest();
    if (latest.items.length) {
      return { items: latest.items, total: Math.max(fallback.total || 0, latest.items.length) };
    }
  } catch (error) {
    console.error('读取 B 站动态流失败，改用本地快照:', error);
  }

  return { items: fallback.items, total: fallback.total || fallback.items.length };
}

export default async function Timeline() {
  const { items, total } = await loadVideos();

  return (
    // 🌟 2. 在最外层用 ToastProvider 包裹整个页面
    <ToastProvider>
      <div className="min-h-screen relative pb-32">
        <Navbar />
        <PageTransition>
          <TimelineClient posts={items} total={total} />
        </PageTransition>
      </div>
    </ToastProvider>
  );
}
