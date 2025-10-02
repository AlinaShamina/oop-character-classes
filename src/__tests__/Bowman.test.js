import Bowman from '../js/Bowman';

test('should create a valid Bowman character', () => {
  const character = new Bowman('Oleg');
  expect(character).toEqual({
    name: 'Oleg',
    type: 'Bowman',
    health: 100,
    level: 1,
    attack: 25,
    defence: 25,
  });
});
