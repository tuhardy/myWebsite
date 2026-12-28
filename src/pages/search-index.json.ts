import { getOrderedProjects, getPublishedPosts, getPublishedSkills } from '../utils/content';

export async function GET() {
  const [projects, posts, skills] = await Promise.all([getOrderedProjects(), getPublishedPosts(), getPublishedSkills()]);
  const items = [
    ...projects.map((project) => ({
      type: '项目', title: project.data.title, description: project.data.description,
      category: project.data.category, url: `/projects/${project.id}/`,
      keywords: [...project.data.tags, project.data.category, String(project.data.year)].join(' '),
    })),
    ...posts.map((post) => ({
      type: '博客', title: post.data.title, description: post.data.description,
      category: post.data.category, url: `/blog/${post.id}/`,
      keywords: [...post.data.tags, post.data.category].join(' '),
    })),
    ...skills.map((skill) => ({
      type: 'AI Skill', title: `${skill.data.displayName} (${skill.data.name})`, description: skill.data.status === 'archived' ? `历史版本 · ${skill.data.summary}` : skill.data.summary,
      category: skill.data.status === 'archived' ? `${skill.data.category} · 历史版本` : skill.data.category, url: `/skills/${skill.id}/`,
      keywords: [skill.data.name, skill.data.displayName, ...skill.data.tags, 'AI Agent Skill', 'AI 工作流', '代码动画 MV'].join(' '),
    })),
  ];
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
