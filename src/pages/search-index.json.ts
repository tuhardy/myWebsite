import { getOrderedProjects, getPublishedPosts } from '../utils/content';

export async function GET() {
  const [projects, posts] = await Promise.all([getOrderedProjects(), getPublishedPosts()]);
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
  ];
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
