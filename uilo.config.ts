import { defineUiloConfig } from '@uilo/config/docs';
import { functions } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: functions,
  docs: {
    package: {
      kind: 'library',
      name: '@uilo/kit-style',
      slug: 'kit-style',
      siteId: 'kit',
      sitePath: 'components/kit-style',
      category: { 'zh-CN': '通用', 'en-US': 'Commons' },
      readmeBanner: {
        light: '/brand/uilo-kit-lockup.svg',
        dark: '/brand/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
