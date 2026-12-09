/**
 * Boîte à outils de l'accueil : la liste resserrée choisie par Evy (4 décembre 2026).
 * Logos : Devicon (licence MIT). SQL n'a pas de logo, et Devicon n'a pour Oracle
 * que le nom écrit en petit : icônes en pixel art.
 */
import java from 'devicon/icons/java/java-original.svg?url';
import python from 'devicon/icons/python/python-original.svg?url';
import php from 'devicon/icons/php/php-original.svg?url';
import c from 'devicon/icons/c/c-original.svg?url';
import linux from 'devicon/icons/linux/linux-original.svg?url';
import docker from 'devicon/icons/docker/docker-original.svg?url';
import apache from 'devicon/icons/apache/apache-original.svg?url';
import dbeaver from 'devicon/icons/dbeaver/dbeaver-original.svg?url';
import trello from 'devicon/icons/trello/trello-original.svg?url';
import claude from 'devicon/icons/claude/claude-original.svg?url';
import jetbrains from 'devicon/icons/jetbrains/jetbrains-original.svg?url';
import type { Lang } from '../i18n/ui';

export interface Tool {
  name: string;
  /** Logo (URL d'un SVG) ou icône en pixel art. */
  logo?: string;
  pixel?: 'database' | 'oracle';
}
export interface ToolGroup {
  title: string;
  tools: Tool[];
}

const languages = (title: string): ToolGroup => ({
  title,
  tools: [
    { name: 'Java', logo: java },
    { name: 'Python', logo: python },
    { name: 'PHP', logo: php },
    { name: 'C', logo: c },
  ],
});
const systems = (title: string): ToolGroup => ({
  title,
  tools: [
    { name: 'Linux', logo: linux },
    { name: 'SQL', pixel: 'database' },
    { name: 'Docker', logo: docker },
    { name: 'Apache', logo: apache },
    { name: 'Oracle', pixel: 'oracle' },
  ],
});
const tools = (title: string, jetbrainsName: string): ToolGroup => ({
  title,
  tools: [
    { name: 'DBeaver', logo: dbeaver },
    { name: 'Trello', logo: trello },
    { name: 'Claude', logo: claude },
    { name: jetbrainsName, logo: jetbrains },
  ],
});

export const toolbox: Record<Lang, { title: string; groups: ToolGroup[] }> = {
  fr: {
    title: 'Ma boîte à outils',
    groups: [languages('Langages'), systems('Systèmes'), tools('Outils', 'Suite JetBrains')],
  },
  en: {
    title: 'My toolbox',
    groups: [languages('Languages'), systems('Systems'), tools('Tools', 'JetBrains suite')],
  },
};
