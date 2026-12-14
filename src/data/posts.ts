/* 文章列表数据。列表页与首页共用这份数据，按数组顺序展示（置顶靠 pin 标签）。 */
export interface PostTag {
  label: string;
  pin?: boolean;
}

export interface Post {
  /** 站内路径，用于跳转与 key */
  href: string;
  thumb: string;
  date: string;
  /** 中文 / 英文两套标题、摘要、标签与配图 alt */
  titleZh: string;
  titleEn: string;
  excerptZh: string;
  excerptEn: string;
  altZh: string;
  altEn: string;
  tagsZh: PostTag[];
  tagsEn: PostTag[];
}

export const POSTS: Post[] = [
  {
    href: '/posts/hyperstatus',
    thumb: import.meta.env.BASE_URL + 'images/hyperstatus-cover.jpg',
    date: '2026-12-14',
    titleZh: 'HyperStatus项目日志：把澎湃3.0的状态栏跟随搬回4.0',
    titleEn: 'HyperStatus dev log: bringing HyperOS 3.0 status bar follow back to 4.0',
    excerptZh: '一个 LSPosed 模块从逆向 3.0、踩坑「搬真身」到用原生双栏跑通状态栏跟随的全过程。',
    excerptEn:
      'How an LSPosed module went from decompiling HyperOS 3.0 and failed surface tricks to a native two-bar status bar follow on 4.0.',
    altZh: 'HyperStatus 文章配图',
    altEn: 'Illustration for the HyperStatus article',
    tagsZh: [{ label: '项目记录' }, { label: '动效' }, { label: '系统' }],
    tagsEn: [{ label: 'Project log' }, { label: 'Motion' }, { label: 'System' }]
  },
  {
    href: '/posts/about',
    thumb: import.meta.env.BASE_URL + 'images/Image_1764458904822.jpg',
    date: '2026-09-04',
    titleZh: '关于我',
    titleEn: 'About me',
    excerptZh: '网名白吟秋，B站我的世界 UP 主，也是 Ci OS 的作者——很高兴认识你。',
    excerptEn:
      "You can call me Yinqiu. I'm a Minecraft creator on Bilibili and the author of Ci OS — nice to meet you.",
    altZh: '关于我 配图',
    altEn: 'Illustration for About me',
    tagsZh: [{ label: '置顶', pin: true }, { label: '关于' }],
    tagsEn: [{ label: 'Pinned', pin: true }, { label: 'About' }]
  }
];

/** 是否置顶（中文或英文标签任一挂了 pin） */
export function isPinned(post: Post): boolean {
  return post.tagsZh.some((tag) => tag.pin) || post.tagsEn.some((tag) => tag.pin);
}

/** 展示顺序：置顶优先，其余按日期新→旧；同分组内保持原数组顺序（稳定排序） */
export function sortPosts(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => {
    const pinDiff = Number(isPinned(b)) - Number(isPinned(a));
    if (pinDiff !== 0) {
      return pinDiff;
    }
    return b.date.localeCompare(a.date);
  });
}

/* 搜索用的完整文本：中英两套都参与匹配，与旧站读 textContent 的行为一致 */
export function postSearchText(post: Post): string {
  return [
    post.titleZh,
    post.titleEn,
    post.excerptZh,
    post.excerptEn,
    ...post.tagsZh.map((tag) => tag.label),
    ...post.tagsEn.map((tag) => tag.label),
    post.date
  ].join(' ');
}