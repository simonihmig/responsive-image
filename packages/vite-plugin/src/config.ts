import type { Plugin } from 'vite';

export default function configPlugin(): Plugin {
  return {
    name: 'responsive-image/config',
    config() {
      return {
        optimizeDeps: {
          // Generated image modules import this during the first dev request,
          // after Vite's initial dependency scan.
          include: ['@responsive-image/core'],
        },
      };
    },
    configEnvironment(_name, config) {
      if (config.consumer === 'server') {
        return {
          resolve: {
            noExternal: ['@responsive-image/*'],
          },
        };
      }
    },
  };
}
