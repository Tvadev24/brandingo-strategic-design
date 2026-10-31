/** Official technology logos (Devicon, MIT licence) are served from /public/tech. */
export interface Tech {
  name: string;
  logo: string;
}

const t = (name: string, file: string): Tech => ({ name, logo: `/tech/${file}.svg` });

export const TECH_GROUPS: { label: string; items: Tech[] }[] = [
  {
    label: 'Frontend',
    items: [
      t('React', 'react'),
      t('Next.js', 'nextjs'),
      t('JavaScript', 'javascript'),
      t('TypeScript', 'typescript'),
      t('HTML5', 'html5'),
      t('CSS3', 'css3'),
    ],
  },
  {
    label: 'Backend',
    items: [t('Node.js', 'nodejs'), t('Express.js', 'express'), t('PHP', 'php'), t('Laravel', 'laravel'), t('Python', 'python')],
  },
  { label: 'Database', items: [t('PostgreSQL', 'postgresql'), t('MySQL', 'mysql'), t('MongoDB', 'mongodb')] },
  { label: 'Mobile', items: [t('React Native', 'react'), t('Flutter', 'flutter')] },
  {
    label: 'Cloud & DevOps',
    items: [t('AWS', 'aws'), t('Azure', 'azure'), t('Docker', 'docker'), t('GitHub', 'github'), t('CI/CD', 'githubactions')],
  },
  {
    label: 'Design',
    items: [t('Figma', 'figma'), t('Adobe Photoshop', 'photoshop'), t('Adobe Illustrator', 'illustrator')],
  },
];

export const ALL_TECH = TECH_GROUPS.flatMap((g) => g.items);

const byName = new Map(ALL_TECH.map((x) => [x.name.toLowerCase(), x]));
/** Finds a logo for a technology name used in service/project data (e.g. "Microsoft Azure"). */
export function techLogo(name: string): string | undefined {
  const key = name.toLowerCase();
  return (
    byName.get(key)?.logo ??
    byName.get(key.replace(/^microsoft\s+/, '').replace(/^adobe\s+/, 'adobe '))?.logo ??
    ALL_TECH.find((x) => key.startsWith(x.name.toLowerCase()))?.logo
  );
}
