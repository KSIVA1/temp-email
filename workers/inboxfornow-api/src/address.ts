const ANIMALS = [
  'fox', 'heron', 'otter', 'wren', 'pine', 'crane', 'badger', 'lynx',
  'sparrow', 'marten', 'rook', 'vole', 'dove', 'wolf', 'bear', 'eagle',
  'hawk', 'finch', 'robin', 'swift', 'falcon', 'osprey', 'raven', 'jay',
  'owl', 'hare', 'mole', 'shrew', 'stoat', 'ferret', 'bison', 'moose',
  'elk', 'deer', 'stag', 'ram', 'goat', 'lamb', 'puma', 'tiger',
  'lion', 'panther', 'jaguar', 'cobra', 'viper', 'gecko', 'newt', 'toad',
  'frog', 'salmon', 'trout', 'bass', 'pike', 'perch', 'carp', 'cod',
  'tuna', 'seal', 'whale', 'walrus', 'panda', 'koala', 'sloth', 'lemur',
  'chimp', 'gibbon', 'tapir', 'camel', 'llama', 'alpaca', 'zebra', 'rhino',
  'hippo', 'gator', 'iguana', 'parrot', 'macaw', 'toucan', 'stork', 'ibis',
  'egret', 'pelican', 'puffin', 'tern', 'gull', 'lark', 'pipit', 'dingo',
  'jackal', 'hyena', 'mink', 'orca', 'ray', 'squid', 'clam', 'snail',
  'crab', 'moth', 'beetle', 'ant', 'wasp', 'cricket', 'mantis', 'cicada',
  'coral', 'starling', 'magpie', 'thrush', 'oriole', 'bunting', 'plover',
  'curlew', 'avocet', 'gannet', 'grouse', 'quail', 'pheasant', 'condor',
  'kite', 'ermine', 'bobcat', 'coyote', 'emu', 'kiwi', 'skunk',
];

const ISSUED_ANIMALS = new Set(ANIMALS);

export function generateLocal(): string {
  const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  const num = Math.floor(10000 + Math.random() * 90000);
  return `${animal}${num}`;
}

// Expired inboxes are hard-deleted, so a rejected address cannot be looked up.
// Matching the shape we issue separates mail for an expired address from
// catch-all spam without keeping any record of past addresses.
export function looksIssued(localPart: string): boolean {
  const match = localPart.match(/^([a-z]+)[1-9]\d{4}$/);
  return !!match && ISSUED_ANIMALS.has(match[1]);
}
