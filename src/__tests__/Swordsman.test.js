import Swordsman from '../js/Swordsman';

test('should create a valid Swordsman character', () => {
  const character = new Swordsman('Ivan');
  expect(character).toEqual({
    name: 'Ivan',
    type: 'Swordsman',
    health: 100,
    level: 1,
    attack: 40,
    defence: 10,
  });
});
