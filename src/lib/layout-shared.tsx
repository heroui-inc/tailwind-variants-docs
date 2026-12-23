import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export { getVersion } from '@/components/site-header';

export const baseOptions = (): BaseLayoutProps => {
  return {
    themeSwitch: {
      enabled: false
    },
    searchToggle: {
      enabled: false
    },
    links: []
  };
};

export const docsOptions = (): BaseLayoutProps => {
  return {
    nav: {
      url: '/'
    },
    themeSwitch: {
      enabled: false
    },
    searchToggle: {
      enabled: false
    },
    links: []
  };
};
