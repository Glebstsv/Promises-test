import GameSaving from '../src/GameSaving';

describe('GameSaving', () => {
  test('should correctly construct GameSaving object from plain object', () => {
    const input = {
      id: 9,
      created: 1546300800,
      userInfo: {
        id: 1,
        name: 'Hitman',
        level: 10,
        points: 2000,
      },
    };

    const saving = new GameSaving(input);

    expect(saving).toBeInstanceOf(GameSaving);
    expect(saving.id).toBe(9);
    expect(saving.created).toBe(1546300800);
    expect(saving.userInfo).toEqual({
      id: 1,
      name: 'Hitman',
      level: 10,
      points: 2000,
    });
  });

  test('should copy all fields from input object', () => {
    const input = {
      id: 42,
      created: 1234567890,
      userInfo: {
        id: 2,
        name: 'Agent',
        level: 99,
        points: 9999,
      },
    };

    const saving = new GameSaving(input);

    expect(saving.id).toBe(input.id);
    expect(saving.created).toBe(input.created);
    expect(saving.userInfo).toEqual(input.userInfo);
  });
});