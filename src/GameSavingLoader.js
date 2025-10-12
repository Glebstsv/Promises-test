import read from './reader';
import json from './parser';
import GameSaving from './GameSaving';

export default class GameSavingLoader {
  static load() {
    return read()
      .then((data) => json(data))
      .then((jsonString) => {
        const parsed = JSON.parse(jsonString);
        return new GameSaving(parsed);
      })
      .catch((error) => Promise.reject(error));
  }
}