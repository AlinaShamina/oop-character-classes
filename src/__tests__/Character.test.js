import Character from '../js/Character';

describe('Character class', () => {
  test('valid character creation', () => {
    const char = new Character('Hero', 'Zombie');
    expect(char.name).toBe('Hero');
    expect(char.type).toBe('Zombie');
    expect(char.health).toBe(100);
    expect(char.level).toBe(1);
  });

  test('invalid name throws error', () => {
    expect(() => new Character('A', 'Bowman')).toThrow('Invalid name');
  });

  test('invalid type throws error', () => {
    expect(() => new Character('Hero', 'Orc')).toThrow('Invalid type');
  });

  test('levelUp increases level and stats', () => {
    const char = new Character('Test', 'Bowman');
    char.attack = 20;
    char.defence = 30;
    char.levelUp();
    expect(char.level).toBe(2);
    expect(char.attack).toBeCloseTo(24);
    expect(char.defence).toBeCloseTo(36);
    expect(char.health).toBe(100);
  });

  test('levelUp throws if dead', () => {
    const char = new Character('Test', 'Daemon');
    char.health = 0;
    expect(() => char.levelUp()).toThrow('Cannot level up a dead character');
  });

  test('damage reduces health correctly', () => {
    const char = new Character('Test', 'Magician');
    char.defence = 20;
    char.damage(50); // 50 * (1 - 0.2) = 40
    expect(char.health).toBe(60);
  });

  test('damage does not go below 0', () => {
    const char = new Character('Test', 'Magician');
    char.defence = 0;
    char.damage(200);
    expect(char.health).toBe(0);
  });
});
