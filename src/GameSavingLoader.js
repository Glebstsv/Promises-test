import read from './reader';
import json from './parser';
import GameSaving from './GameSaving';

export default class GameSavingLoader {
  static async load() {
    try {
      const data = await read();
      const value = await json(data);
      const parsed = JSON.parse(value);
      return new GameSaving(parsed);
    } catch (error) {
      throw new Error('Failed to load game saving');
    }
  }
}