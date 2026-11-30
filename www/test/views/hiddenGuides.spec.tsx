import * as React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import { RouterProvider, createMemoryRouter } from 'react-router';
import { routes } from '../../src/routes';
import { ColorModeProvider } from '../../src/components/color-mode';
import { allGuides } from '../../src/views/GuideView';
import { getHiddenRoutes, hiddenGuidePages } from '../../src/hiddenGuides';
import { getSiteRoutes } from '../../src/navigation.data';
import { getAllRoutes } from '../../src/entry-server';
import { supportedLocales } from '../../src/locale';
import { localeGet } from '../../src/utils/LocaleUtils';

vi.mock('react-github-btn', () => ({ default: () => null }));

describe('hidden guides', () => {
  it('are not in the navigation', () => {
    hiddenGuidePages.forEach(guide => {
      expect(allGuides).not.toContain(guide);
    });
  });

  it('are not in the sitemap routes', () => {
    getHiddenRoutes().forEach(route => {
      expect(getSiteRoutes()).not.toContain(route);
    });
  });

  it('are prerendered, in every locale', () => {
    const allRoutes = getAllRoutes();
    getHiddenRoutes().forEach(route => {
      expect(allRoutes).toContain(route);
      supportedLocales.forEach(locale => expect(allRoutes).toContain(`/${locale}${route}`));
    });
  });

  it.each(supportedLocales)('have a title in %s', locale => {
    hiddenGuidePages.forEach(guide => {
      expect(localeGet(locale, 'guide', guide), `guide "${guide}"`).toEqual(expect.any(String));
    });
  });

  it('render the zoom and pan guide by URL', () => {
    const router = createMemoryRouter(routes, { initialEntries: ['/en-US/guide/zoom-and-pan/'] });
    const screen = render(
      <ColorModeProvider>
        <RouterProvider router={router} />
      </ColorModeProvider>,
    );
    expect(screen.getByRole('heading', { name: 'Zoom & Pan', level: 1 })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Zoom & Pan' })).not.toBeInTheDocument();
  });
});
