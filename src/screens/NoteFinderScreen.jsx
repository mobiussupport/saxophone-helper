import { useState } from 'react';
import { Link } from 'react-router-dom';
import { saxophoneFingerings, getBeginnerNotes } from '../data/saxophoneFingerings';
import SaxophoneKeyDiagram from '../components/SaxophoneKeyDiagram';
import StaffNotation from '../components/StaffNotation';

function NoteFinderScreen() {
  const [selectedNote, setSelectedNote] = useState('G');
  const beginnerNotes = getBeginnerNotes();

  const noteData = saxophoneFingerings[selectedNote];

  const playNote = () => {
    // TODO: Implement with Tone.js
    console.log('Playing note:', selectedNote);
  };

  // Organize notes by range
  const lowNotes = ['low-Bb', 'low-B', 'low-C', 'D'];
  const middleNotes = ['E', 'F', 'G', 'A', 'B', 'C'];
  const highNotes = ['D-high', 'E-high', 'F-high', 'G-high', 'A-high'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Link to="/" className="nav-button">
              <span className="text-2xl">⬅️</span>
            </Link>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 flex items-center gap-3">
                <span>🎵</span>
                Quick Note Finder
              </h1>
              <p className="text-gray-600 mt-1">Click any note to see how to play it</p>
            </div>
          </div>
          <Link to="/" className="nav-button">
            <span className="text-2xl">🏠</span>
          </Link>
        </header>

        {/* Note Selection */}
        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Pick a Note:</h2>

          {/* Beginner Notes (Highlighted) */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-green-600 font-bold">★ BEST FOR BEGINNERS</span>
              <span className="text-sm text-gray-600">(Start here!)</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {beginnerNotes.map(noteKey => {
                const note = saxophoneFingerings[noteKey];
                return (
                  <button
                    key={noteKey}
                    onClick={() => setSelectedNote(noteKey)}
                    className={`px-6 py-4 rounded-xl font-bold text-xl transition-all border-2 ${
                      selectedNote === noteKey
                        ? 'bg-yellow-400 border-yellow-600 text-gray-900 shadow-lg scale-110'
                        : 'bg-green-100 border-green-300 text-green-800 hover:bg-green-200'
                    }`}
                  >
                    {note.noteName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* All Notes by Range */}
          <div className="space-y-4">
            {/* Low Notes */}
            <div>
              <div className="text-sm font-bold text-gray-600 mb-2">🔽 LOW NOTES</div>
              <div className="flex flex-wrap gap-2">
                {lowNotes.map(noteKey => {
                  const note = saxophoneFingerings[noteKey];
                  return (
                    <NoteButton
                      key={noteKey}
                      noteKey={noteKey}
                      note={note}
                      isSelected={selectedNote === noteKey}
                      onClick={() => setSelectedNote(noteKey)}
                    />
                  );
                })}
              </div>
            </div>

            {/* Middle Notes */}
            <div>
              <div className="text-sm font-bold text-gray-600 mb-2">➡️ MIDDLE NOTES (Most Common)</div>
              <div className="flex flex-wrap gap-2">
                {middleNotes.map(noteKey => {
                  const note = saxophoneFingerings[noteKey];
                  return (
                    <NoteButton
                      key={noteKey}
                      noteKey={noteKey}
                      note={note}
                      isSelected={selectedNote === noteKey}
                      onClick={() => setSelectedNote(noteKey)}
                    />
                  );
                })}
              </div>
            </div>

            {/* High Notes */}
            <div>
              <div className="text-sm font-bold text-gray-600 mb-2">🔼 HIGH NOTES</div>
              <div className="flex flex-wrap gap-2">
                {highNotes.map(noteKey => {
                  const note = saxophoneFingerings[noteKey];
                  return (
                    <NoteButton
                      key={noteKey}
                      noteKey={noteKey}
                      note={note}
                      isSelected={selectedNote === noteKey}
                      onClick={() => setSelectedNote(noteKey)}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Selected Note Display */}
        {noteData && (
          <div className="space-y-6">
            {/* Note Info Card */}
            <div className="card bg-gradient-to-r from-yellow-100 to-yellow-200 border-4 border-yellow-400">
              <div className="text-center mb-4">
                <div className="text-6xl font-bold text-gray-800 mb-2">
                  {noteData.noteName}
                </div>
                <div className="text-xl text-gray-700 font-semibold">
                  {noteData.name}
                </div>
              </div>

              {/* Staff Position */}
              <div className="bg-white p-4 rounded-lg mb-4">
                <h3 className="text-center font-bold text-gray-700 mb-3">Where is this note on the staff?</h3>
                <StaffNotation highlightedNote={selectedNote} />
              </div>

              {/* Play Button */}
              <button
                onClick={playNote}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl text-xl shadow-lg transition-all active:scale-95"
              >
                🔊 HEAR THIS NOTE
              </button>
            </div>

            {/* Fingering Diagram */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                How to Play: {noteData.noteName}
              </h2>
              <div className="mb-4">
                <div className="text-lg text-gray-700 bg-blue-50 p-4 rounded-lg">
                  {noteData.description}
                </div>
              </div>
              <SaxophoneKeyDiagram fingering={noteData.fingering} />
            </div>

            {/* Tips Card */}
            <div className="card bg-gradient-to-r from-purple-100 to-pink-100">
              <h3 className="text-xl font-bold text-gray-800 mb-3">💡 Practice Tip:</h3>
              <p className="text-lg text-gray-700">{noteData.tips}</p>

              <div className="mt-4">
                <span className={`inline-block px-4 py-2 rounded-full font-bold ${
                  noteData.difficulty === 'easy'
                    ? 'bg-green-200 text-green-800'
                    : noteData.difficulty === 'medium'
                    ? 'bg-yellow-200 text-yellow-800'
                    : 'bg-red-200 text-red-800'
                }`}>
                  Difficulty: {noteData.difficulty.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Note Button Component
function NoteButton({ noteKey, note, isSelected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-3 rounded-lg font-bold transition-all border-2 ${
        isSelected
          ? 'bg-yellow-400 border-yellow-600 text-gray-900 shadow-lg scale-110'
          : 'bg-white border-gray-300 text-gray-800 hover:bg-gray-100 hover:border-gray-400'
      }`}
    >
      {note.noteName}
    </button>
  );
}

export default NoteFinderScreen;
