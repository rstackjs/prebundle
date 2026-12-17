import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export default {
  prettier: true,
  dependencies: [
    {
      name: 'chalk',
      target: 'es2020',
    },
    {
      name: '@astrojs/sitemap',
      target: 'es2020',
    },
    {
      name: 'fs-extra/esm',
      dtsOnly: true,
      copyDts: true,
      beforeBundle(task) {
        task.depPath = dirname(
          fileURLToPath(import.meta.resolve('@types/fs-extra/package.json')),
        );
      },
    },
  ],
};
