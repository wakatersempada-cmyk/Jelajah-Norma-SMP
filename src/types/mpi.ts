export type AppView =
  | 'opening'
  | 'intro'
  | 'guide'
  | 'objectives'
  | 'map'
  | 'mission'
  | 'rewards';

export type MissionStatus = 'not_started' | 'in_progress' | 'completed';

export type MissionId = 'misi-1' | 'misi-2' | 'misi-3' | 'misi-4' | 'misi-5';

export type Object3DKind =
  | 'board'
  | 'scale'
  | 'compass'
  | 'tree'
  | 'lantern'
  | 'pavilion'
  | 'tablet'
  | 'crystal'
  | 'mirror'
  | 'bridge'
  | 'arch'
  | 'traffic'
  | 'courthouse'
  | 'scroll'
  | 'family_house'
  | 'school_bell'
  | 'community_hall'
  | 'harmony_tower';

export interface ExploreObject3D {
  id: string;
  name: string;
  kind: Object3DKind;
  position: [number, number, number];
  accentHex: string;
  shortHint: string;
  conceptTitle: string;
  conceptBody: string;
  concreteExample: string;
  keyTerm: string;
}

export interface ClassifyCategory {
  id: string;
  label: string;
  description: string;
  accentColor: string;
}

export interface ClassifyItem {
  id: string;
  text: string;
  correctCategoryId: string;
  correctExplanation: string;
  wrongHint: string;
}

export interface SimulationOption {
  id: string;
  label: string;
  isRecommended: boolean;
  consequenceTitle: string;
  feedback: string;
  normInsight: string;
}

export interface SimulationScenario {
  id: string;
  environment: string;
  situation: string;
  question: string;
  options: SimulationOption[];
}

export interface MatchingPair {
  id: string;
  leftText: string;
  rightText: string;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  contextCase?: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    feedback: string;
  }[];
  hint: string;
}

export type MissionActivity =
  | {
      type: 'classify';
      title: string;
      instruction: string;
      categories: ClassifyCategory[];
      items: ClassifyItem[];
    }
  | {
      type: 'simulation';
      title: string;
      instruction: string;
      scenarios: SimulationScenario[];
    }
  | {
      type: 'matching';
      title: string;
      instruction: string;
      pairs: MatchingPair[];
    };

export interface MissionDefinition {
  id: MissionId;
  order: number;
  title: string;
  islandName: string;
  subtitle: string;
  themeColor: string;
  themeBgClass: string;
  themeTextClass: string;
  mapPosition: [number, number, number];
  storyIntro: string;
  summaryPoints: {
    label: string;
    value: string;
  }[];
  exploreObjects: ExploreObject3D[];
  activity: MissionActivity;
  secondaryActivity?: MissionActivity;
  quiz: QuizQuestion[];
  xpReward: number;
  badgeId: string;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  criteria: string;
  accentHex: string;
}

export interface MissionProgress {
  status: MissionStatus;
  exploredIds: string[];
  activityDone: boolean;
  secondaryActivityDone: boolean;
  quizScore: number;
  quizTotal: number;
  mistakesCount: number;
  starsEarned: number; // 0..3
  xpEarned: number;
  completedAt?: string;
}

export interface StudentProfile {
  name: string;
  grade: string;
}

export interface PlayerProgressState {
  profile: StudentProfile;
  missions: Record<MissionId, MissionProgress>;
  unlockedBadges: string[];
  reflectionNote: string;
}
