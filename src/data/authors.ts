// Who signs the articles. An article's "author" in Blog.json is a key of this list.
// A person signs better than "the team" (readers and search engines both trust a name): add each
// person who writes, then put their key on their articles. Unknown keys fall back to the team.
//
//   'prenom-nom': { name: 'Prénom Nom', role: 'Développeur, Silvercore', person: true, url: 'https://…' },

export type Author = {
  name: string;
  role?: string;   // one short line under the name: what they do at Silvercore
  url?: string;    // a public page of theirs (GitHub, Mastodon, site), optional
  person: boolean; // false for the team itself
};

export const TEAM = 'Équipe Silvercore';

export const AUTHORS: Record<string, Author> = {
  [TEAM]: { name: TEAM, person: false },
};

export function authorOf(key: string): Author {
  return AUTHORS[key] ?? AUTHORS[TEAM];
}
