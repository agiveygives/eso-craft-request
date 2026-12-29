/* eslint-env jest */
import { UPDATE_ARMOR_MATS, UPDATE_JEWELRY_MATS, UPDATE_WEAPON_MATS } from './constants';
import initialState from './initialState';
import reducer from './reducers';
import utils from './utils';

const runesFor = (piece) => ({
  essenceRunes: [{ piece, name: 'Oko' }],
  potencyRunes: [{ piece, name: 'Jora' }],
  aspectRunes: [{ piece, name: 'Ta' }],
});

test('removing gear with an incomplete glyph keeps every rune for the remaining gear', () => {
  const runes = runesFor('head');
  runes.essenceRunes.push({ piece: 'chest', name: 'Deni' });
  runes.potencyRunes.push({ piece: 'chest', name: 'Jora' });

  const result = utils.addRemoveGlyphMats(['head', 'chest'], '1', runes, {}, [], { pieces: ['head'] });
  expect(result).toEqual(runesFor('head'));
});

test('clearing a glyph on another piece leaves the material list intact', () => {
  expect(utils.removeGlyph(runesFor('head'), 'chest')).toEqual(runesFor('head'));
});

test.each([
  [UPDATE_ARMOR_MATS, 'head'],
  [UPDATE_JEWELRY_MATS, 'ring1'],
  [UPDATE_WEAPON_MATS, 'primary1'],
])('%s removes all runes when the user selects None', (type, piece) => {
  const state = { ...initialState, glyphMaterials: runesFor(piece) };
  const result = reducer(state, {
    type, piece, attribute: 'Glyph', value: 'common.none',
  });
  expect(result.glyphMaterials).toEqual(initialState.glyphMaterials);
});
