import { STATUS_URL, SOCIALS } from '@/src/constants';
import { BlogService } from '@/src/services/blogService';

/* The questions as numbered rows: the number and the question on the left, the answer on the right,
   every answer open (no accordion), a hairline between rows. Used on the home page and on /faq. */

// the few places an answer names something that has its own page get a link
const LINKS: [string, string][] = [
  ['page d’état', STATUS_URL],
  ['formulaire de contact', '/contact'],
  ['serveur Discord de support', SOCIALS.discordSupport],
];

function withLinks(text: string) {
  const parts: React.ReactNode[] = [text];
  for (const [words, href] of LINKS) {
    for (let k = 0; k < parts.length; k++) {
      const part = parts[k];
      if (typeof part !== 'string' || !part.includes(words)) continue;
      const [before, ...rest] = part.split(words);
      parts.splice(k, 1, before, <a key={words} href={href}>{words}</a>, rest.join(words));
      break;
    }
  }
  return parts;
}

export function QaRows({ items, start = 1, level = 3 }: {
  items: { question: string; answer: string; read?: string }[]; start?: number; level?: 2 | 3;
}) {
  const H = level === 2 ? 'h2' : 'h3';
  return (
    <ol className="qa" start={start}>
      {items.map((f, i) => (
        <li className="qa__row" key={f.question}>
          <span className="qa__n" aria-hidden="true">{String(start + i).padStart(2, '0')}</span>
          <H className="qa__q">{f.question}</H>
          <div className="qa__a">
            <p>{withLinks(f.answer)}</p>
            {f.read && <ReadMore id={f.read} />}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** the article that goes further than the answer; nothing when the article is gone */
function ReadMore({ id }: { id: string }) {
  const post = BlogService.getPostById(id);
  if (!post) return null;
  return <a className="qa__read" href={`/blog/${post.id}`}><span className="t-label">À lire</span>{post.title}</a>;
}
