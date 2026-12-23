
const NAMES = [
  'Osiris', 'Fire', 'Borg', 'Phoenix',
  'Thunder', 'Water', 'Dragon', 'Ice',
  'Kraken', 'Storm', 'Shadow', 'Titan',
  'Venom', 'Ghost', 'Lava', 'Crystal',
  'Meteor', 'Venus', 'Zeus', 'Atlas',
  'Orion', 'Neptune', 'Frost', 'Ember'
];

export function generateMoveName(existingNames) {
  const used = existingNames.map(name =>
    name.trim().toLowerCase()
  );

  const available = NAMES.filter(name =>
    !used.includes(name.toLowerCase())
  );

  if (available.length > 0) {
    const index = Math.floor(
      Math.random() * available.length
    );

    return available[index];
  }

  const base = NAMES[
    Math.floor(Math.random() * NAMES.length)
  ];

  let number = 2;

  while (used.includes(`${base} ${number}`.toLowerCase())) {
    number++;
  }

  return `${base} ${number}`;
}