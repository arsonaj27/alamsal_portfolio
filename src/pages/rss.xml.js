import rss from '@astrojs/rss';
import { projects } from '../projects';
import { person } from '../consts';
export function GET(context) {
  return rss({
    title: person.name + ' | Research',
    description: person.description,
    site: context.site,
    items: projects.map((p) => ({
      title: p.title,
      description: p.summary,
      link: '/research/' + p.slug + '/',
    })),
  });
}
