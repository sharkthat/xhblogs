import { NextRequest, NextResponse } from 'next/server';
import { BILI_PAGE_SIZE, fetchBiliVideos } from '@/lib/bilibili';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** GET /api/bilibili/videos?pn=2 —— 归档页「加载更多」使用的分页接口 */
export async function GET(request: NextRequest) {
  const pnRaw = Number(request.nextUrl.searchParams.get('pn') || '1');
  const pn = Number.isFinite(pnRaw) && pnRaw >= 1 ? Math.min(Math.floor(pnRaw), 60) : 1;
  try {
    const data = await fetchBiliVideos(pn, BILI_PAGE_SIZE);
    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=1800' },
    });
  } catch (error) {
    console.error('[bilibili/videos] fetch failed:', error);
    return NextResponse.json(
      { error: '获取 B 站投稿失败，请稍后再试', items: [], total: 0, pn, ps: BILI_PAGE_SIZE },
      { status: 502 }
    );
  }
}
