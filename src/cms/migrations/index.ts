import * as migration_20261228_131823_initial_website from './20261228_131823_initial_website';

export const migrations = [
  {
    up: migration_20261228_131823_initial_website.up,
    down: migration_20261228_131823_initial_website.down,
    name: '20261228_131823_initial_website'
  },
];
