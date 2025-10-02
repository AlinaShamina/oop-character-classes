import Undead from '../js/Undead';

test('should create a valid Undead character', () => {
  const character = new Undead('Nikita');
  expect(character).toEqual({
    name: 'Nikita',
    type: 'Undead',
    health: 100,
    level: 1,
    attack: 25,
    defence: 25,
  });
});
