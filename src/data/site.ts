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
    { label: 'AI Skills', href: '/skills' },
  ],
} as const;

export const isExampleContent = true;
