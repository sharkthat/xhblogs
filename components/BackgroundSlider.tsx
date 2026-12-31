"use client";
import { useState, useEffect } from 'react';
import { siteConfig } from '../siteConfig';

export default function BackgroundSlider() {
  const [index, setIndex] = useState(0);
  // 首屏只加载第一张背景，稍后再预载下一张，避免一次性下载全部大图
  const [armed, setArmed] = useState(false);

  // 🌟 壁纸分组系统：优先使用「激活分组」的图片轮播；无分组数据时回退到旧版 bgImages
  const activeGroup = siteConfig.bgGroups?.find(
    (g) => g.id === siteConfig.activeBgGroup
  );
  const images = activeGroup ? activeGroup.images : siteConfig.bgImages || [];

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 10000); // 10秒切换一次

    return () => clearInterval(timer);
  }, [images.length]);

  // 首屏绘制后再预载下一张背景
  useEffect(() => {
    const t = setTimeout(() => setArmed(true), 2500);
    return () => clearTimeout(t);
  }, []);

  // 图片列表长度变化时重置索引，防止越界
  useEffect(() => { setIndex(0); }, [images.length]);

  const nextIndex = (index + 1) % images.length;

  return (
    <div className="absolute inset-0 z-[-10] overflow-hidden">
      {images.map((img, i) => {
        // 只有当前显示的一张和预载的下一张才真正发起图片请求
        const shouldLoad = i === index || (armed && i === nextIndex);
        return (
          <div
            key={img}
            className="absolute inset-0 transition-opacity duration-[2000ms] ease-in-out transform-gpu"
            style={{
              backgroundImage: shouldLoad ? `url(${img})` : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              // 当前显示的图片 opacity 为 1，其他的为 0
              opacity: i === index ? 1 : 0,
              // 解决层级重叠导致的渲染压力
              visibility: Math.abs(i - index) <= 1 || (i === images.length - 1 && index === 0) ? 'visible' : 'hidden'
            }}
          />
        );
      })}
    </div>
  );
}
