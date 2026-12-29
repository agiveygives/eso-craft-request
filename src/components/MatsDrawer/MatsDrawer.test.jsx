/* eslint-env jest */
import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import { IntlProvider } from 'react-intl';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import messages from '../../i18n';
import initialState from '../../store/initialState';
import MatsDrawer from './MatsDrawer';

const container = document.createElement('div');

const renderDrawer = (materials, locale = 'en-US') => {
  const store = createStore(() => ({ ...initialState, ...materials }));
  act(() => {
    ReactDOM.render(
      <Provider store={store}>
        <IntlProvider locale={locale} messages={messages[locale]}>
          <MatsDrawer open setDrawerOpen={jest.fn()} />
        </IntlProvider>
      </Provider>,
      container,
    );
  });
};

afterEach(() => {
  act(() => { ReactDOM.unmountComponentAtNode(container); });
});

const downloadText = () => {
  const link = document.querySelector('a[download="eso-materials.txt"]');
  expect(link).not.toBeNull();
  return decodeURIComponent(link.href.split(',')[1]);
};

test('disables export when there are no materials', () => {
  renderDrawer({});
  expect(document.querySelector('a[download]')).toBeNull();
  expect(document.querySelector('button[download]').disabled).toBe(true);
});

test('exports grouped totals and only complete glyphs in the drawer language', () => {
  const pieces = ['head', 'chest'];
  renderDrawer({
    materials: pieces.map((requestPiece) => ({
      requestPiece,
      gearType: `gear.armor.${requestPiece}`,
      weight: 'gear.armor.weight.heavy',
      type: 'materials.heavy.ironIngots',
      count: requestPiece === 'head' ? 5 : 7,
    })),
    quality: pieces.map((piece) => ({ piece, count: 2, material: 'materials.heavy.quality.fine' })),
    traits: pieces.map((requestPiece) => ({ requestPiece, stone: 'gear.armor.traits.training.stone' })),
    styles: pieces.map((requestPiece) => ({ requestPiece, stone: 'crafting.stone.2.darkElf' })),
    glyphMaterials: {
      essenceRunes: pieces.map((piece) => ({ piece, name: 'Oko' })),
      potencyRunes: pieces.map((piece) => ({ piece, name: 'Jora' })),
      aspectRunes: [{ piece: 'head', name: 'Ta' }],
    },
  }, 'fr');

  expect(downloadText()).toBe([
    'Equipement\n12 × Lingots de fer',
    'Qualite\n4 × Pierre a affuter',
    'Traits\n2 × émeraude',
    'Styles\n2 × Obsidienne',
    'Runes\n1 × Oko\n1 × Jora\n1 × Ta',
  ].join('\n\n'));
});

test('omits empty groups and uses the English stone name when French is unavailable', () => {
  renderDrawer({ styles: [{ requestPiece: 'head', stone: 'crafting.stone.92.ancestralAkaviri' }] }, 'fr');
  expect(downloadText()).toBe('Styles\n1 × Burnished Goldscale');
});
