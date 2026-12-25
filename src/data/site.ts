// 全站个人资料集中在这里修改。项目和文章等内容仍为示例。
export const site = {
  name: 'Timeless J',
  title: 'Timeless J · 个人网站',
  description: '一个普通人的项目、文字与生活记录。',
  role: '普通人',
  email: 'hello@example.com',
  location: '中国',
  github: 'https://github.com/',
  navigation: [
    { label: '首页', href: '/' },
    { label: '项目', href: '/projects' },
    { label: '博客', href: '/blog' },
    { label: 'Skills', href: '/#skills' },
  ],
  skillGroups: [
    { title: '开发基础', skills: ['TypeScript', 'JavaScript', 'HTML / CSS', 'Git'] },
    { title: '框架与工具', skills: ['React', 'Vue', 'Astro', 'Vite'] },
    { title: '设计与体验', skills: ['响应式设计', '交互动效', '可访问性', '设计 Tokens'] },
  ],
} as const;

export const isExampleContent = true;
