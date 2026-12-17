import { mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { type FullConfig } from '@playwright/test';

export default function globalSetup(config: FullConfig) {
  const projectRoot = dirname(config.configFile!);
  const resultsRoot = resolve(projectRoot, 'allure-results');
  const target = resolve(resultsRoot, 'automation-exercise');
  if (dirname(target) !== resultsRoot) throw new Error('Unexpected Allure results path');
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
}
