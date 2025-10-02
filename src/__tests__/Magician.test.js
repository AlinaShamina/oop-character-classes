import Magician from '../js/Magician';

test('should create a valid Magician character', () => {
  const character = new Magician('Egor');
  expect(character).toEqual({
    name: 'Egor',
    type: 'Magician',
    health: 100,
    level: 1,
    attack: 10,
    defence: 40,
  });
});
