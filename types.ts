export interface AdGoal {
  primaryObjective: string;
  targetAudience: string;
}

export interface CoreIdea {
  keyMessage: string;
  emotionalHook: string;
}

export interface StoryboardScene {
  sceneNumber: number;
  visualDescription: string;
  cameraFraming: string;
  onScreenText?: string;
}

export interface CreativeDirection {
  recommendedTone: string;
  musicVoiceStyle: string;
  visualStyle: string;
}

export interface CreativeBrief {
  adGoal: AdGoal;
  coreIdea: CoreIdea;
  videoScript: string;
  storyboard: StoryboardScene[];
  creativeDirection: CreativeDirection;
}

export interface GenerateAdParams {
  productName: string;
  productDescription: string;
  image?: File | null;
}
