import { TRACK_EVENTS } from '@/lib/tracking';
import type { TrackEventName } from '@/lib/tracking';

export const HERO_TITLE_WORDS = ['Systèmes électroniques spécifiques, du besoin au livrable fiable'] as const;

export const ABOUT_FAMILIES = [
  'Électronique spécifique : cartes, interfaces, capteurs, alimentation, reprise d’existant, mise au point et validation.',
  'Instrumentation, contrôle et automatisme : bancs, armoires, automates, variateurs, protocoles terrain et remise en service.',
  'Dispositifs techniques pour le réel : audio, LED, scène, installation, diffusion, robustesse terrain et intégration d’usage.',
  'Énergie, stockage et optimisation : mesure, batterie, conversion, supervision, télémétrie et amélioration d’exploitation.',
  'Montages multi-techniques avec partenaires : mécanique, fabrication, logiciel, intégration, scénographie et formation selon le bon périmètre.'
] as const;

export type CaseStudy = {
  tag: string;
  color: 'cyan' | 'vio' | 'amber';
  title: string;
  context: string;
  intervention: string;
  result: string;
  link?: {
    label: string;
    href: string;
    event: TrackEventName;
    destination: string;
    external?: boolean;
  };
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    tag: 'Industries créatives',
    color: 'cyan',
    title: 'Système audio embarqué sur batterie pour le spectacle',
    context: 'KXKM, compagnie de spectacle vivant — besoin d\u2019un système audio autonome, portable, résistant au terrain.',
    intervention: 'Architecture ESP32, gestion batterie LiFePO4, amplification classe D, firmware custom. Conception PCB complète et prototypage.',
    result: 'Mise à jour OTA, 26 tests automatisés et intégration continue sur le dépôt public.',
    link: {
      label: 'Voir le repo hardware',
      href: 'https://github.com/KomplexKapharnaum/KXKM_ESP32_Audio_Battery_hardware',
      event: TRACK_EVENTS.outboundGithubProjectAudioBattery,
      destination: 'github.com/KomplexKapharnaum/KXKM_ESP32_Audio_Battery_hardware',
      external: true
    }
  },
  {
    tag: 'Industrie',
    color: 'vio',
    title: 'Diagnostic et remise en service d\u2019une ligne automatisée',
    context: 'Site industriel — automate Siemens S7 en défaut, production arrêtée, équipe locale en difficulté.',
    intervention: 'Diagnostic terrain : lecture programme, analyse des E/S, identification du défaut variateur. Remise en service et documentation.',
    result: 'Ligne relancée en 3 jours. Procédure de diagnostic documentée pour l\u2019équipe maintenance.'
  },
  {
    tag: 'Formation',
    color: 'amber',
    title: 'Formation PCB et embarqué pour une école d\u2019art numérique',
    context: 'École supérieure — étudiants designers avec zéro bagage électronique, besoin de prototyper leurs projets.',
    intervention: 'Programme sur mesure 3 jours : bases électroniques, KiCad, soudure, ESP32. Chaque étudiant repart avec un PCB fonctionnel.',
    result: '12 étudiants formés, 8 prototypes fonctionnels. Format reconduit l\u2019année suivante.'
  }
];
