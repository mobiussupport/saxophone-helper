import { Link, useParams } from 'react-router-dom';
import { saxophoneFingerings } from '../data/saxophoneFingerings';

// Import the same song data as PracticeScreen
const songs = {
  'hot-cross-buns': {
    name: 'Hot Cross Buns',
    difficulty: 'easy',
    notes: [
      { key: 'B', duration: 'quarter' },
      { key: 'A', duration: 'quarter' },
      { key: 'G', duration: 'quarter' },
      { key: 'G', duration: 'quarter' },
      { key: 'B', duration: 'quarter' },
      { key: 'A', duration: 'quarter' },
      { key: 'G', duration: 'half' },
    ]
  },
  'scale-concert-bb': {
    name: 'Scale - Concert Bb',
    difficulty: 'easy',
    notes: [
      { key: 'G', duration: 'quarter' },
      { key: 'A', duration: 'quarter' },
      { key: 'B', duration: 'quarter' },
      { key: 'C', duration: 'quarter' },
      { key: 'D-high', duration: 'quarter' },
      { key: 'E-high', duration: 'quarter' },
      { key: 'F-high', duration: 'quarter' },
      { key: 'G-high', duration: 'half' },
    ]
  },
  'jingle-bells': {
    name: 'Jingle Bells',
    difficulty: 'medium',
    isChristmas: true,
    notes: [
      { key: 'E', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'E', duration: 'half' },
      { key: 'E', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'E', duration: 'half' },
      { key: 'E', duration: 'quarter' },
      { key: 'G', duration: 'quarter' },
      { key: 'C', duration: 'quarter' },
      { key: 'D', duration: 'quarter' },
      { key: 'E', duration: 'whole' },
    ]
  },
  'mary-had-little-lamb': {
    name: 'Mary Had a Little Lamb',
    difficulty: 'easy',
    notes: [
      { key: 'E', duration: 'quarter' },
      { key: 'D', duration: 'quarter' },
      { key: 'C', duration: 'quarter' },
      { key: 'D', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'E', duration: 'half' },
      { key: 'D', duration: 'quarter' },
      { key: 'D', duration: 'quarter' },
      { key: 'D', duration: 'half' },
      { key: 'E', duration: 'quarter' },
      { key: 'G', duration: 'quarter' },
      { key: 'G', duration: 'half' },
    ]
  },
  'twinkle-twinkle': {
    name: 'Twinkle Twinkle Little Star',
    difficulty: 'easy',
    notes: [
      { key: 'C', duration: 'quarter' },
      { key: 'C', duration: 'quarter' },
      { key: 'G', duration: 'quarter' },
      { key: 'G', duration: 'quarter' },
      { key: 'A', duration: 'quarter' },
      { key: 'A', duration: 'quarter' },
      { key: 'G', duration: 'half' },
      { key: 'F', duration: 'quarter' },
      { key: 'F', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'D', duration: 'quarter' },
      { key: 'D', duration: 'quarter' },
      { key: 'C', duration: 'half' },
    ]
  },
  'silent-night': {
    name: 'Silent Night',
    difficulty: 'medium',
    isChristmas: true,
    notes: [
      { key: 'G', duration: 'quarter' },
      { key: 'A', duration: 'eighth' },
      { key: 'G', duration: 'quarter' },
      { key: 'E', duration: 'half' },
      { key: 'G', duration: 'quarter' },
      { key: 'A', duration: 'eighth' },
      { key: 'G', duration: 'quarter' },
      { key: 'E', duration: 'half' },
      { key: 'D-high', duration: 'quarter' },
      { key: 'D-high', duration: 'quarter' },
      { key: 'B', duration: 'half' },
      { key: 'C', duration: 'quarter' },
      { key: 'C', duration: 'quarter' },
      { key: 'G', duration: 'half' },
    ]
  },
  'we-wish-merry-christmas': {
    name: 'We Wish You a Merry Christmas',
    difficulty: 'medium',
    isChristmas: true,
    notes: [
      { key: 'G', duration: 'quarter' },
      { key: 'C', duration: 'quarter' },
      { key: 'C', duration: 'eighth' },
      { key: 'D', duration: 'eighth' },
      { key: 'C', duration: 'eighth' },
      { key: 'B', duration: 'eighth' },
      { key: 'A', duration: 'quarter' },
      { key: 'A', duration: 'quarter' },
      { key: 'A', duration: 'quarter' },
      { key: 'D', duration: 'quarter' },
      { key: 'D', duration: 'eighth' },
      { key: 'E', duration: 'eighth' },
      { key: 'D', duration: 'eighth' },
      { key: 'C', duration: 'eighth' },
      { key: 'B', duration: 'quarter' },
      { key: 'G', duration: 'quarter' },
    ]
  },
  'ode-to-joy': {
    name: 'Ode to Joy',
    difficulty: 'medium',
    notes: [
      { key: 'E', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'F', duration: 'quarter' },
      { key: 'G', duration: 'quarter' },
      { key: 'G', duration: 'quarter' },
      { key: 'F', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'D', duration: 'quarter' },
      { key: 'C', duration: 'quarter' },
      { key: 'C', duration: 'quarter' },
      { key: 'D', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'D', duration: 'eighth' },
      { key: 'D', duration: 'half' },
    ]
  },
  'when-saints': {
    name: 'When the Saints Go Marching In',
    difficulty: 'medium',
    notes: [
      { key: 'C', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'F', duration: 'quarter' },
      { key: 'G', duration: 'half' },
      { key: 'C', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'F', duration: 'quarter' },
      { key: 'G', duration: 'half' },
      { key: 'C', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'F', duration: 'quarter' },
      { key: 'G', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'C', duration: 'quarter' },
      { key: 'E', duration: 'quarter' },
      { key: 'D', duration: 'whole' },
    ]
  },
  'amazing-grace': {
    name: 'Amazing Grace',
    difficulty: 'medium',
    notes: [
      { key: 'C', duration: 'eighth' },
      { key: 'F', duration: 'quarter' },
      { key: 'A', duration: 'eighth' },
      { key: 'F', duration: 'quarter' },
      { key: 'A', duration: 'quarter' },
      { key: 'F', duration: 'eighth' },
      { key: 'D', duration: 'quarter' },
      { key: 'C', duration: 'eighth' },
      { key: 'C', duration: 'quarter' },
      { key: 'A', duration: 'eighth' },
      { key: 'F', duration: 'quarter' },
      { key: 'F', duration: 'quarter' },
      { key: 'E', duration: 'half' },
    ]
  }
};

function SongPreviewScreen() {
  const { songId } = useParams();
  const song = songs[songId] || songs['hot-cross-buns'];

  // Get unique notes for the song
  const uniqueNotes = [...new Set(song.notes.map(n => n.key))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Link to="/" className="nav-button">
              <span className="text-2xl">⬅️</span>
            </Link>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 flex items-center gap-3">
                <span>{song.isChristmas ? '🎄' : '🎷'}</span>
                {song.name}
              </h1>
              <span className={`inline-block mt-2 text-xs px-3 py-1 rounded-full font-semibold ${
                song.difficulty === 'easy'
                  ? 'bg-green-200 text-green-800'
                  : 'bg-yellow-200 text-yellow-800'
              }`}>
                {song.difficulty}
              </span>
            </div>
          </div>
        </header>

        {/* Sheet Music Preview */}
        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Song Preview:</h2>
          <div className="bg-white p-6 rounded-lg border-2 border-gray-300 overflow-x-auto">
            {/* Simplified staff with all notes */}
            <div className="relative min-w-max">
              {/* Staff Lines */}
              <div className="relative" style={{ height: '150px' }}>
                {[0, 1, 2, 3, 4].map((lineIndex) => (
                  <div
                    key={lineIndex}
                    className="absolute w-full border-t-2 border-gray-800"
                    style={{ top: `${lineIndex * 30 + 15}px` }}
                  />
                ))}

                {/* Ledger Lines for notes above/below staff */}
                <div className="absolute inset-0 flex items-center gap-8 px-16">
                  {song.notes.map((note, index) => {
                    const notePositions = {
                      'E': 4, 'F': 3.5, 'G': 3, 'A': 2.5, 'B': 2, 'C': 1.5,
                      'D': 1, 'D-high': 1, 'E-high': 0.5, 'F-high': 0, 'G-high': -0.5
                    };
                    const position = notePositions[note.key] || 3;

                    // Only render ledger lines for notes that need them
                    if (position === -0.5 || position === 0.5) {
                      return (
                        <div
                          key={`ledger-${index}`}
                          className="relative"
                          style={{ top: `${position * 30 - 30}px` }}
                        >
                          {/* Ledger line for G-high (above staff) */}
                          {position === -0.5 && (
                            <div
                              className="absolute border-t-2 border-gray-800"
                              style={{
                                top: '15px',
                                left: '-20px',
                                width: '50px'
                              }}
                            />
                          )}
                        </div>
                      );
                    }
                    return null;
                  })}
                </div>

                {/* Notes */}
                <div className="absolute inset-0 flex items-center gap-8 px-16">
                  {song.notes.map((note, index) => {
                    const noteData = saxophoneFingerings[note.key];

                    // Calculate vertical position based on note
                    const notePositions = {
                      'E': 4,      // Line 1 (bottom)
                      'F': 3.5,    // Space 1
                      'G': 3,      // Line 2
                      'A': 2.5,    // Space 2
                      'B': 2,      // Line 3 (middle)
                      'C': 1.5,    // Space 3
                      'D': 1,      // Line 4
                      'D-high': 1, // Line 4
                      'E-high': 0.5, // Space 4
                      'F-high': 0,   // Line 5 (top)
                      'G-high': -0.5 // Above staff
                    };
                    const position = notePositions[note.key] || 3;

                    return (
                      <div
                        key={index}
                        className="relative"
                        style={{ top: `${position * 30 - 30}px` }}
                      >
                        {/* Note Head */}
                        <div className="w-10 h-10 bg-blue-500 border-3 border-blue-700 rounded-full flex items-center justify-center transition-all">
                          <span className="text-xs font-bold text-white">{noteData.noteName}</span>
                        </div>

                        {/* Note Number */}
                        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-bold text-gray-600">
                          {index + 1}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Song Information */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Song Stats */}
          <div className="card">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Song Details:</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-semibold text-gray-700">Total Notes:</span>
                <span className="text-2xl font-bold text-blue-600">{song.notes.length}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <span className="font-semibold text-gray-700">Difficulty:</span>
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                  song.difficulty === 'easy'
                    ? 'bg-green-200 text-green-800'
                    : 'bg-yellow-200 text-yellow-800'
                }`}>
                  {song.difficulty.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="font-semibold text-gray-700">Different Notes:</span>
                <span className="text-2xl font-bold text-green-600">{uniqueNotes.length}</span>
              </div>
            </div>
          </div>

          {/* Notes Used */}
          <div className="card">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Notes in This Song:</h3>
            <div className="flex flex-wrap gap-2">
              {uniqueNotes.map((noteKey) => {
                const noteData = saxophoneFingerings[noteKey];
                return (
                  <div
                    key={noteKey}
                    className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 border-2 border-blue-300 rounded-lg"
                  >
                    <div className="font-bold text-gray-800">{noteData.noteName}</div>
                    <div className="text-xs text-gray-600">{noteData.description}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <Link
            to={`/practice/${songId}`}
            className="block bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-6 px-8 rounded-xl text-xl text-center shadow-lg transition-all active:scale-95"
          >
            ▶️ START PRACTICING
          </Link>
          <Link
            to="/"
            className="block bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-6 px-8 rounded-xl text-xl text-center shadow-lg transition-all active:scale-95"
          >
            ⬅️ BACK TO HOME
          </Link>
        </div>

        {/* Encouragement */}
        <div className="card bg-gradient-to-r from-pink-100 to-purple-100">
          <p className="text-center text-lg font-semibold text-gray-700">
            💡 TIP: Take your time and practice slowly. You've got this!
          </p>
        </div>
      </div>
    </div>
  );
}

export default SongPreviewScreen;
