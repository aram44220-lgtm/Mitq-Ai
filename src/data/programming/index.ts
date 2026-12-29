import { ERA_FOUNDATIONS } from './eraFoundations';
import { ERA_MODERN } from './eraModern';
import { ERA_PIONEERS } from './eraPioneers';
import { ERA_WEB } from './eraWeb';
import { REF_FOUNDATIONS } from './refFoundations';
import { REF_MODERN } from './refModern';
import { REF_PIONEERS } from './refPioneers';
import { REF_WEB } from './refWeb';
import type { LanguageReference, ProgrammingLanguage } from './types';

export * from './types';

export const PROGRAMMING_LANGUAGES: ProgrammingLanguage[] = [
  ...ERA_PIONEERS,
  ...ERA_FOUNDATIONS,
  ...ERA_WEB,
  ...ERA_MODERN,
];

export const LANGUAGE_REFERENCES: Record<string, LanguageReference> = {
  ...REF_PIONEERS,
  ...REF_FOUNDATIONS,
  ...REF_WEB,
  ...REF_MODERN,
};

export function getProgrammingLanguageById(id: string): ProgrammingLanguage | undefined {
  return PROGRAMMING_LANGUAGES.find((lang) => lang.id === id);
}

export function getLanguageReference(id: string): LanguageReference | undefined {
  return LANGUAGE_REFERENCES[id];
}
