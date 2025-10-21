import { type Repository } from "./types";

/**
 * calculate the top 5 most starred repositories
 * @param Repository array of repositry data from github api
 * @returns Array of objects containing repository names and their star counts
 * Example return [{ repo: "linux", starts: 4000 }]
 */

export const calculateMostStarredRepos = (repositories: Repository[]): {repo: string, stars: number}[] => {
  if (repositories.length == 0) return [];
  const starredRepos = repositories.map((repo) => {
    return {repo: repo.name, stars: repo.stargazerCount}
  }).sort((a, b)=> b.stars - a.stars ).slice(0, 5);
  return starredRepos;
}

/**
 * calculate the top 5 most used program lang across all repositories
 * @param Repository Array of repositry data from github api
 * @return Array of objects containing langue name and their count
 * Example return
 */

export const calculatePopularLanguages = (repositories: Repository[]): {language: string; count: number}[] => {
  if (repositories.length == 0) return [];

  const languages: {[key: string]: number} = {};

  repositories.forEach((repo) => {
    if (repo.languages.edges.length == 0) return;
    repo.languages.edges.forEach(language => {
      const {name} = language.node;
      languages[name] = (languages[name] || 0) + 1;
    })
  })
  
  if (Object.keys(languages).length == 0) return [];
  return (Object.entries(languages).sort(([, a], [, b]) =>  b-a)).slice(0, 5).map(([language, count])=> ({language, count}) );
}