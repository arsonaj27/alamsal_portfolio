import { publication as paper } from '../consts';

export function GET() {
  const text = `@article{paudel2024nbc,
  author = {${paper.authors.join(' and ')}},
  title = {{${paper.title}}},
  journal = {${paper.journal}},
  year = {${paper.year}},
  volume = {${paper.volume}},
  number = {${paper.issue}},
  pages = {${paper.pages.replace('–', '--')}},
  url = {${paper.url}}
}
`;
  return new Response(text, { headers: { 'Content-Type': 'application/x-bibtex; charset=utf-8' } });
}
