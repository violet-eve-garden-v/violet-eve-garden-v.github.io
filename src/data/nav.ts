export interface NavItem {
  index: string;
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { index: '00', label: '首页', href: '/' },
  { index: '01', label: '剧情脉络', href: '/lore' },
  { index: '02', label: '人物档案', href: '/characters' },
  { index: '03', label: '美术图库', href: '/gallery' },
  { index: '04', label: '文章手记', href: '/articles' },
  { index: '05', label: '关于', href: '/about' },
];
