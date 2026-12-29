export interface CampusEvent {
  id: number;
  title: string;
  category: string;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}

export const EVENTS: CampusEvent[] = [
  {
    id: 1,
    title: 'Creative Coding Lab',
    category: 'Workshop',
    date: '2027-02-04T14:00:00',
    place: 'Digital Lab 2',
    price: 0,
    imageUrl: 'coding.svg',
    description:
      'Turn a few lines of JavaScript into a moving poster. Start with a grid, experiment with color and take home a sketch that responds to your mouse. Bring a laptop with a browser.',
  },
  {
    id: 2,
    title: 'The Future of Sound',
    category: 'Talk',
    date: '2027-02-09T17:30:00',
    place: 'Main Auditorium',
    price: 5,
    imageUrl: 'sound.svg',
    description:
      'Listen to familiar campus sounds transformed into music. The student audio team will break down a track layer by layer and answer questions about field recording.',
  },
  {
    id: 3,
    title: 'Campus Run Club',
    category: 'Sport',
    date: '2027-02-13T09:00:00',
    place: 'North Gate',
    price: 0,
    imageUrl: 'run.svg',
    description:
      'Meet by the north gate for a warm-up and a relaxed three-kilometer loop around campus. Choose a walking or jogging group and bring a water bottle.',
  },
  {
    id: 4,
    title: 'Poster Design Studio',
    category: 'Workshop',
    date: '2027-02-18T15:00:00',
    place: 'Art Studio A',
    price: 8,
    imageUrl: 'design.svg',
    description:
      'Make a two-color print for a campus cause. Try paper cutouts, arrange type and swap feedback with another designer. Materials are included.',
  },
  {
    id: 5,
    title: 'Stargazing Social',
    category: 'Meetup',
    date: '2027-02-22T19:00:00',
    place: 'Science Courtyard',
    price: 0,
    imageUrl: 'stars.svg',
    description:
      'Join the astronomy club for a guided tour of the winter sky. Learn to read a star chart and try a club telescope. In cloudy weather the group meets in the planetarium.',
  },
  {
    id: 6,
    title: 'Rapid Chess Open',
    category: 'Competition',
    date: '2027-02-27T10:00:00',
    place: 'Student Center',
    price: 3,
    imageUrl: 'chess.svg',
    description:
      'Play five rounds of rapid chess with ten minutes per player. Pairings change each round. Boards and clocks are provided, and beginners are welcome.',
  },
];
