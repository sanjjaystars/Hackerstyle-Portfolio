const GITHUB_API = 'https://api.github.com';

export async function fetchGithubProjects(username) {
  const token = process.env.GITHUB_TOKEN;
  const headers = {
    Accept: 'application/vnd.github+json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };

  const response = await fetch(`${GITHUB_API}/users/${username}/repos?sort=updated&per_page=12`, {
    headers,
    next: { revalidate: 900 }
  });

  if (!response.ok) {
    throw new Error('Unable to fetch GitHub repositories');
  }

  const repos = await response.json();

  return repos
    .filter((repo) => !repo.fork)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description || 'No description provided.',
      stars: repo.stargazers_count,
      language: repo.language || 'N/A',
      url: repo.html_url
    }));
}
