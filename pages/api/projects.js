import { fetchGithubProjects } from '@/utils/github';

export default async function handler(req, res) {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'sanjjaystars';

  try {
    const projects = await fetchGithubProjects(username);
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=3600');
    return res.status(200).json({ projects });
  } catch (error) {
    return res.status(500).json({ message: error.message, projects: [] });
  }
}
