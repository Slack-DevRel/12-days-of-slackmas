const gifts = [
  { day: 1, ordinal: 'first', gift: 'A partridge in a pear tree', item: 'Partridge in a pear tree', emoji: '🍐' },
  { day: 2, ordinal: 'second', gift: 'Two turtle doves', item: 'Turtle dove', emoji: '🕊️' },
  { day: 3, ordinal: 'third', gift: 'Three French hens', item: 'French hen', emoji: '🐔' },
  { day: 4, ordinal: 'fourth', gift: 'Four calling birds', item: 'Calling bird', emoji: '🐦' },
  { day: 5, ordinal: 'fifth', gift: 'Five golden rings', item: 'Golden ring', emoji: '💍' },
  { day: 6, ordinal: 'sixth', gift: 'Six geese a-laying', item: 'Goose', emoji: '🪿' },
  { day: 7, ordinal: 'seventh', gift: 'Seven swans a-swimming', item: 'Swan', emoji: '🦢' },
  { day: 8, ordinal: 'eighth', gift: 'Eight maids a-milking', item: 'Maid', emoji: '🥛' },
  { day: 9, ordinal: 'ninth', gift: 'Nine ladies dancing', item: 'Lady', emoji: '💃' },
  { day: 10, ordinal: 'tenth', gift: 'Ten lords a-leaping', item: 'Lord', emoji: '🦵' },
  { day: 11, ordinal: 'eleventh', gift: 'Eleven pipers piping', item: 'Piper', emoji: '🎶' },
  { day: 12, ordinal: 'twelfth', gift: 'Twelve drummers drumming', item: 'Drummer', emoji: '🥁' },
];

const lastDay = gifts.length;

const giftFor = (day) => gifts[day - 1];

const isDay = (day) => Number.isInteger(day) && day >= 1 && day <= lastDay;

export { giftFor, gifts, isDay, lastDay };
