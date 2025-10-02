import Zombie from '../js/Zombie';

test('should create a valid Zombie character', () => {
  const character = new Zombie('Igor');
  expect(character).toEqual({
    name: 'Igor',
    type: 'Zombie',
    health: 100,
    level: 1,
    attack: 40,
    defence: 10,
  });
});
