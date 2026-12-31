// 🛡️ 本文件由 XingHuiSama 控制台自动生成，请勿手动修改
export interface Photo { url: string; caption?: string; }
export interface Album { id: string; title: string; description: string; cover: string; date: string; photos: Photo[]; }

export const albums: Album[] = [
  {
    "id": "motto-commission",
    "title": "motto 的画册",
    "description": "粉丝 motto 为蓝前约的稿件合集 · 请勿盗用",
    "cover": "/photowall/motto/01-cake.webp",
    "date": "2026.12",
    "photos": [
      {
        "url": "/photowall/motto/01-cake.webp",
        "caption": "生日蛋糕"
      },
      {
        "url": "/photowall/motto/02-starlight.webp",
        "caption": "星夜黑翼"
      },
      {
        "url": "/photowall/motto/03-angel.webp",
        "caption": "月海天使"
      },
      {
        "url": "/photowall/motto/04-eyes.webp",
        "caption": "三格眼神"
      },
      {
        "url": "/photowall/motto/05-neon.webp",
        "caption": "霓虹波普"
      }
    ]
  },
  {
    "id": "buhuang-commission",
    "title": "不慌的画册",
    "description": "粉丝 不慌 为蓝前约的稿件合集 · 请勿盗用",
    "cover": "/photowall/buhuang/01-mug.webp",
    "date": "2026.12",
    "photos": [
      {
        "url": "/photowall/buhuang/01-mug.webp",
        "caption": "猫猫马克杯"
      },
      {
        "url": "/photowall/buhuang/02-devil.webp",
        "caption": "恶魔全身"
      },
      {
        "url": "/photowall/buhuang/03-point.webp",
        "caption": "戳戳脸颊"
      },
      {
        "url": "/photowall/buhuang/04-hug.webp",
        "caption": "抱紧玩偶"
      },
      {
        "url": "/photowall/buhuang/05-miao.webp",
        "caption": "喵~"
      },
      {
        "url": "/photowall/buhuang/06-say.webp",
        "caption": "这很神圣"
      },
      {
        "url": "/photowall/buhuang/07-lue.webp",
        "caption": "略~"
      }
    ]
  }
];