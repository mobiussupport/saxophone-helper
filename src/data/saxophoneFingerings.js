// Alto Saxophone Fingering Chart
// Keys notation:
// LH = Left Hand (L1 = index, L2 = middle, L3 = ring finger)
// RH = Right Hand (R1 = index, R2 = middle, R3 = ring finger)
// LP = Left Pinky keys, RP = Right Pinky keys
// Oct = Octave key, Palm = Palm keys

export const saxophoneFingerings = {
  // Low Notes (below the staff)
  'low-Bb': {
    name: 'Low B♭',
    noteName: 'B♭',
    octave: 'low',
    staffPosition: 'below-below-below',
    fingering: {
      leftHand: { L1: true, L2: true, L3: true },
      rightHand: { R1: true, R2: true, R3: true, side_Bb: true },
      pinky: { low_Bb: true },
      octave: false,
      palm: {}
    },
    difficulty: 'hard',
    description: 'Press all main keys + low B♭ side key',
    tips: 'Use firm embouchure. Make sure all keys seal completely.'
  },
  'low-B': {
    name: 'Low B',
    noteName: 'B',
    octave: 'low',
    staffPosition: 'below-below',
    fingering: {
      leftHand: { L1: true, L2: true, L3: true },
      rightHand: { R1: true, R2: true, R3: true },
      pinky: { low_B: true },
      octave: false,
      palm: {}
    },
    difficulty: 'hard',
    description: 'Press all main keys + low B key',
    tips: 'Advanced note - Strong air support needed for low notes.'
  },
  'low-C': {
    name: 'Low C',
    noteName: 'C',
    octave: 'low',
    staffPosition: 'below',
    fingering: {
      leftHand: { L1: true, L2: true, L3: true },
      rightHand: { R1: true, R2: true, R3: true },
      pinky: { low_C: true },
      octave: false,
      palm: {}
    },
    difficulty: 'hard',
    description: 'Press all main keys + low C key',
    tips: 'Advanced note - One of the lowest notes. Keep steady air flow and practice after mastering beginner notes.'
  },

  // Staff Notes (on the lines and spaces)
  'D': {
    name: 'D',
    noteName: 'D',
    octave: 'middle',
    staffPosition: 'below',
    fingering: {
      leftHand: { L1: true, L2: true, L3: true },
      rightHand: { R1: true, R2: true, R3: true },
      pinky: {},
      octave: false,
      palm: {}
    },
    difficulty: 'easy',
    description: 'Press all six main keys',
    tips: 'This is often the first note beginners learn!'
  },
  'E': {
    name: 'E',
    noteName: 'E',
    octave: 'middle',
    staffPosition: 'space-1',
    fingering: {
      leftHand: { L1: true, L2: true, L3: true },
      rightHand: { R1: true, R2: true },
      pinky: {},
      octave: false,
      palm: {}
    },
    difficulty: 'easy',
    description: 'Press 5 keys (all left hand + R1, R2)',
    tips: 'Great beginner note. Easy to play!'
  },
  'F': {
    name: 'F',
    noteName: 'F',
    octave: 'middle',
    staffPosition: 'line-1',
    fingering: {
      leftHand: { L1: true, L2: true, L3: true },
      rightHand: { R1: true },
      pinky: {},
      octave: false,
      palm: {}
    },
    difficulty: 'easy',
    description: 'Press 4 keys (all left hand + R1)',
    tips: 'Common note in beginner songs.'
  },
  'G': {
    name: 'G',
    noteName: 'G',
    octave: 'middle',
    staffPosition: 'space-2',
    fingering: {
      leftHand: { L1: true, L2: true, L3: true },
      rightHand: {},
      pinky: {},
      octave: false,
      palm: {}
    },
    difficulty: 'easy',
    description: 'Press only left hand keys (L1, L2, L3)',
    tips: 'Just your left hand - easy!'
  },
  'A': {
    name: 'A',
    noteName: 'A',
    octave: 'middle',
    staffPosition: 'line-2',
    fingering: {
      leftHand: { L1: true, L2: true },
      rightHand: {},
      pinky: {},
      octave: false,
      palm: {}
    },
    difficulty: 'easy',
    description: 'Press L1 and L2 only',
    tips: 'Getting easier - fewer fingers!'
  },
  'B': {
    name: 'B',
    noteName: 'B',
    octave: 'middle',
    staffPosition: 'space-3',
    fingering: {
      leftHand: { L1: true },
      rightHand: {},
      pinky: {},
      octave: false,
      palm: {}
    },
    difficulty: 'easy',
    description: 'Press only L1 (left index finger)',
    tips: 'Just one finger - super easy!'
  },
  'C': {
    name: 'C',
    noteName: 'C',
    octave: 'middle',
    staffPosition: 'line-3',
    fingering: {
      leftHand: { L1: true, L2: true },
      rightHand: {},
      pinky: {},
      octave: false,
      palm: {}
    },
    difficulty: 'easy',
    description: 'Press L1 and L2 (same as A)',
    tips: 'Same fingering as A, just blow harder!'
  },
  'D-high': {
    name: 'D (High)',
    noteName: 'D',
    octave: 'high',
    staffPosition: 'line-4',
    fingering: {
      leftHand: { L1: true, L2: true, L3: true },
      rightHand: { R1: true, R2: true, R3: true },
      pinky: {},
      octave: true,
      palm: {}
    },
    difficulty: 'medium',
    description: 'All main keys + OCTAVE key',
    tips: 'Press the octave key with your left thumb!'
  },
  'E-high': {
    name: 'E (High)',
    noteName: 'E',
    octave: 'high',
    staffPosition: 'space-4',
    fingering: {
      leftHand: { L1: true, L2: true, L3: true },
      rightHand: { R1: true, R2: true },
      pinky: {},
      octave: true,
      palm: {}
    },
    difficulty: 'medium',
    description: 'L1, L2, L3, R1, R2 + OCTAVE',
    tips: 'Same as low E, but add octave key.'
  },
  'F-high': {
    name: 'F (High)',
    noteName: 'F',
    octave: 'high',
    staffPosition: 'line-5',
    fingering: {
      leftHand: { L1: true, L2: true, L3: true },
      rightHand: { R1: true },
      pinky: {},
      octave: true,
      palm: {}
    },
    difficulty: 'medium',
    description: 'Left hand + R1 + OCTAVE',
    tips: 'Top line of the staff!'
  },
  'G-high': {
    name: 'G (High)',
    noteName: 'G',
    octave: 'high',
    staffPosition: 'above-1',
    fingering: {
      leftHand: { L1: true, L2: true, L3: true },
      rightHand: {},
      pinky: {},
      octave: true,
      palm: {}
    },
    difficulty: 'medium',
    description: 'Left hand only + OCTAVE',
    tips: 'Getting into high notes - use firm air!'
  },
  'A-high': {
    name: 'A (High)',
    noteName: 'A',
    octave: 'high',
    staffPosition: 'above-2',
    fingering: {
      leftHand: { L1: true, L2: true },
      rightHand: {},
      pinky: {},
      octave: true,
      palm: {}
    },
    difficulty: 'medium',
    description: 'L1, L2 + OCTAVE',
    tips: 'High note - tighten embouchure slightly.'
  },

  // Palm Key Notes (very high)
  'B-high': {
    name: 'B (High)',
    noteName: 'B',
    octave: 'high',
    staffPosition: 'above-3',
    fingering: {
      leftHand: { L1: true },
      rightHand: {},
      pinky: {},
      octave: true,
      palm: { side_C: true }
    },
    difficulty: 'hard',
    description: 'L1 + octave + side C key',
    tips: 'Advanced note - needs strong embouchure.'
  },
  'C-high': {
    name: 'C (High)',
    noteName: 'C',
    octave: 'very-high',
    staffPosition: 'above-4',
    fingering: {
      leftHand: {},
      rightHand: {},
      pinky: {},
      octave: false,
      palm: { palm_D: true }
    },
    difficulty: 'hard',
    description: 'Only palm D key',
    tips: 'Very high note - practice makes perfect!'
  }
};

// Helper function to get all notes in order
export const getAllNotesInOrder = () => {
  return [
    'low-Bb', 'low-B', 'low-C', 'D', 'E', 'F', 'G', 'A', 'B', 'C',
    'D-high', 'E-high', 'F-high', 'G-high', 'A-high', 'B-high', 'C-high'
  ];
};

// Get notes by difficulty level
export const getNotesByDifficulty = (difficulty) => {
  return Object.entries(saxophoneFingerings)
    .filter(([_, note]) => note.difficulty === difficulty)
    .map(([key, _]) => key);
};

// Get beginner-friendly notes (for initial learning)
export const getBeginnerNotes = () => {
  return ['D', 'E', 'F', 'G', 'A', 'B'];
};

export default saxophoneFingerings;
