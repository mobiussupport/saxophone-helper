import { useState } from 'react';
import { Link } from 'react-router-dom';
import { saxophoneFingerings, getAllNotesInOrder } from '../data/saxophoneFingerings';
import SaxophoneKeyDiagram from '../components/SaxophoneKeyDiagram';

function FingeringChartScreen() {
  const [selectedNote, setSelectedNote] = useState(null);
  const allNotes = getAllNotesInOrder();

  const playNote = (noteKey) => {
    // TODO: Implement with Tone.js
    console.log('Playing note:', noteKey);
  };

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
                <span>🎷</span>
                Complete Fingering Chart
              </h1>
              <p className="text-gray-600 mt-1">Click any note to see fingering and hear it</p>
            </div>
          </div>
        </header>

        {/* Valve Guide */}
        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">How to Read the Chart:</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="font-semibold text-blue-900 mb-2">🟢 Green/Filled Circle = Press this key</p>
              <p className="text-sm text-blue-800">Put your finger down on this key</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-semibold text-gray-900 mb-2">⚪ White/Empty Circle = Key is open</p>
              <p className="text-sm text-gray-700">Don't press this key</p>
            </div>
          </div>
        </div>

        {/* Beginner Guidance */}
        <div className="card mb-6 bg-gradient-to-r from-green-100 to-blue-100 border-2 border-green-500">
          <h3 className="text-xl font-bold text-gray-800 mb-3">🌟 Start Here!</h3>
          <p className="text-gray-700 mb-2">
            <strong>For Beginners:</strong> Focus on the <span className="px-2 py-1 bg-green-200 text-green-800 font-bold rounded">GREEN</span> notes first.
            These are the easiest to learn!
          </p>
          <p className="text-sm text-gray-600">
            Once you're comfortable with the green notes, try the <span className="px-2 py-1 bg-yellow-200 text-yellow-800 font-bold rounded">YELLOW</span> notes.
            Save the <span className="px-2 py-1 bg-red-200 text-red-800 font-bold rounded">RED</span> notes for later when you're more advanced.
          </p>
        </div>

        {/* Notes Grid */}
        <div className="card mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">All Notes:</h2>
          <div className="space-y-2">
            {allNotes.map((noteKey) => {
              const note = saxophoneFingerings[noteKey];
              const isSelected = selectedNote === noteKey;

              return (
                <div
                  key={noteKey}
                  onClick={() => setSelectedNote(noteKey)}
                  className={`p-4 rounded-lg cursor-pointer transition-all border-2 ${
                    isSelected
                      ? 'bg-yellow-100 border-yellow-500 shadow-lg scale-105'
                      : 'bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    {/* Note Name */}
                    <div className="flex items-center gap-4">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold ${
                        note.difficulty === 'easy'
                          ? 'bg-green-200 text-green-800'
                          : note.difficulty === 'medium'
                          ? 'bg-yellow-200 text-yellow-800'
                          : 'bg-red-200 text-red-800'
                      }`}>
                        {note.noteName}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-bold text-gray-800">{note.name}</h3>
                          {note.difficulty === 'hard' && (
                            <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full animate-pulse">
                              ADVANCED
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{note.description}</p>
                        {note.difficulty === 'hard' && (
                          <p className="text-xs text-red-600 font-semibold mt-1">
                            ⚠️ Practice beginner notes first!
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Fingering Visual (simplified) */}
                    <div className="flex items-center gap-2">
                      <div className="text-xs text-gray-600 mr-2">Fingering:</div>
                      <div className="flex gap-1">
                        <FingerIndicator pressed={note.fingering.leftHand.L1} label="L1" />
                        <FingerIndicator pressed={note.fingering.leftHand.L2} label="L2" />
                        <FingerIndicator pressed={note.fingering.leftHand.L3} label="L3" />
                      </div>
                      <div className="w-px h-8 bg-gray-300 mx-2"></div>
                      <div className="flex gap-1">
                        <FingerIndicator pressed={note.fingering.rightHand.R1} label="R1" />
                        <FingerIndicator pressed={note.fingering.rightHand.R2} label="R2" />
                        <FingerIndicator pressed={note.fingering.rightHand.R3} label="R3" />
                      </div>
                      {note.fingering.octave && (
                        <>
                          <div className="w-px h-8 bg-gray-300 mx-2"></div>
                          <div className="px-2 py-1 bg-purple-500 text-white text-xs font-bold rounded">
                            OCT
                          </div>
                        </>
                      )}
                    </div>

                    {/* Play Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        playNote(noteKey);
                      }}
                      className="btn-primary text-sm px-4 py-2"
                    >
                      🔊 Hear It
                    </button>
                  </div>

                  {/* Expanded Details */}
                  {isSelected && (
                    <div className="mt-4 pt-4 border-t-2 border-yellow-300">
                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Detailed Fingering Diagram */}
                        <div>
                          <h4 className="font-bold text-gray-800 mb-3">Detailed Fingering:</h4>
                          <SaxophoneKeyDiagram fingering={note.fingering} />
                        </div>

                        {/* Tips */}
                        <div>
                          <h4 className="font-bold text-gray-800 mb-3">💡 Practice Tips:</h4>
                          <p className="text-gray-700 bg-blue-50 p-3 rounded-lg">{note.tips}</p>

                          <div className="mt-4">
                            <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                              note.difficulty === 'easy'
                                ? 'bg-green-200 text-green-800'
                                : note.difficulty === 'medium'
                                ? 'bg-yellow-200 text-yellow-800'
                                : 'bg-red-200 text-red-800'
                            }`}>
                              Difficulty: {note.difficulty}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Tip */}
        <div className="card bg-gradient-to-r from-purple-100 to-pink-100">
          <p className="text-center text-lg font-semibold text-gray-700">
            💡 TIP: Start with the green (easy) notes and work your way up!
          </p>
        </div>
      </div>
    </div>
  );
}

// Helper component for finger indicators
function FingerIndicator({ pressed, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all ${
        pressed
          ? 'bg-green-500 border-green-600 text-white'
          : 'bg-white border-gray-300 text-gray-400'
      }`}>
        {pressed && '●'}
      </div>
      <span className="text-xs text-gray-500 mt-1">{label}</span>
    </div>
  );
}

export default FingeringChartScreen;
