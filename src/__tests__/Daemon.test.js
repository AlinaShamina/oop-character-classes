import Daemon from '../js/Daemon';

test('should create a valid Daemon character', () => {
  const character = new Daemon('Vladimir');
  expect(character).toEqual({
    name: 'Vladimir',
    type: 'Daemon',
    health: 100,
    level: 1,
    attack: 10,
    defence: 40,
  });
});
