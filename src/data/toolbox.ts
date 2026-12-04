/**
 * Boîte à outils de l'accueil.
 * Source : rubrique « Informatique » du CV (mêmes catégories, mêmes mots),
 * complétée par les outils listés dans les fiches projets (C, GitLab, Claude Code).
 * Logos : Devicon (licence MIT). SQL et virtualisation n'ont pas de logo, et Devicon n'a pour Oracle que le nom écrit en petit : icônes en pixel art.
 */
import java from 'devicon/icons/java/java-original.svg?url';
import python from 'devicon/icons/python/python-original.svg?url';
import php from 'devicon/icons/php/php-original.svg?url';
import c from 'devicon/icons/c/c-original.svg?url';
import html from 'devicon/icons/html5/html5-original.svg?url';
import css from 'devicon/icons/css3/css3-original.svg?url';
import bash from 'devicon/icons/bash/bash-original.svg?url';
import ubuntu from 'devicon/icons/ubuntu/ubuntu-original.svg?url';
import apache from 'devicon/icons/apache/apache-original.svg?url';
import mysql from 'devicon/icons/mysql/mysql-original.svg?url';
import docker from 'devicon/icons/docker/docker-original.svg?url';
import git from 'devicon/icons/git/git-original.svg?url';
import gitlab from 'devicon/icons/gitlab/gitlab-original.svg?url';
import intellij from 'devicon/icons/intellij/intellij-original.svg?url';
import vscode from 'devicon/icons/vscode/vscode-original.svg?url';
import dbeaver from 'devicon/icons/dbeaver/dbeaver-original.svg?url';
import trello from 'devicon/icons/trello/trello-original.svg?url';
import claude from 'devicon/icons/claude/claude-original.svg?url';
import type { Lang } from '../i18n/ui';

export interface Tool {
  name: string;
  /** Logo (URL d'un SVG) ou icône en pixel art. */
  logo?: string;
  pixel?: 'database' | 'oracle' | 'vm';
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
    { name: 'SQL · PL/SQL', pixel: 'database' },
    { name: 'HTML', logo: html },
    { name: 'CSS', logo: css },
    { name: 'Shell', logo: bash },
  ],
});
const systems = (title: string, virtualisation: string): ToolGroup => ({
  title,
  tools: [
    { name: 'Linux (Ubuntu)', logo: ubuntu },
    { name: 'Apache', logo: apache },
    { name: 'MySQL', logo: mysql },
    { name: 'Oracle', pixel: 'oracle' },
    { name: 'Docker', logo: docker },
    { name: virtualisation, pixel: 'vm' },
  ],
});
const tools = (title: string): ToolGroup => ({
  title,
  tools: [
    { name: 'Git', logo: git },
    { name: 'GitLab', logo: gitlab },
    { name: 'IntelliJ', logo: intellij },
    { name: 'VS Code', logo: vscode },
    { name: 'DBeaver', logo: dbeaver },
    { name: 'Trello', logo: trello },
    { name: 'Claude Code', logo: claude },
  ],
});

export const toolbox: Record<Lang, { title: string; groups: ToolGroup[] }> = {
  fr: {
    title: 'Ma boîte à outils',
    groups: [languages('Langages'), systems('Systèmes', 'Virtualisation'), tools('Outils')],
  },
  en: {
    title: 'My toolbox',
    groups: [languages('Languages'), systems('Systems', 'Virtualisation'), tools('Tools')],
  },
};
