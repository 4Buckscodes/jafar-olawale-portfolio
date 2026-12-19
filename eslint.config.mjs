// eslint-config-next 16 ships flat configs; no FlatCompat wrapper needed.
// Include both presets, matching the previous `next/core-web-vitals` + `next/typescript` coverage.
import coreWebVitals from 'eslint-config-next/core-web-vitals';
import typescript from 'eslint-config-next/typescript';

const config = [
  { ignores: ['.next/**', 'node_modules/**', 'out/**', 'next-env.d.ts'] },
  ...coreWebVitals,
  ...typescript,
];

export default config;
