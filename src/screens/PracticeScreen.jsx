import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { saxophoneFingerings } from '../data/saxophoneFingerings';
import SaxophoneKeyDiagram from '../components/SaxophoneKeyDiagram';
import * as Tone from 'tone';

// Sample song data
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

// Map note keys to concert pitches (alto sax sounds a major 6th below written)
const noteToFrequency = {
  'low-C': 'Eb3',
  'low-D': 'F3',
  'E': 'G3',
  'F': 'Ab3',
  'G': 'Bb3',
  'A': 'C4',
  'B': 'D4',
  'C': 'Eb4',
  'D': 'F4',
  'D-high': 'F4',
  'E-high': 'G4',
  'F-high': 'Ab4',
  'G-high': 'Bb4',
  'A-high': 'C5'
};

// Initialize synth once
let synth = null;
let audioStarted = false;

const getSynth = async () => {
  // Start audio context on first interaction
  if (!audioStarted) {
    await Tone.start();
    audioStarted = true;
    console.log('Audio context started');
  }

  if (!synth) {
    synth = new Tone.Synth({
      oscillator: {
        type: 'sawtooth' // Sawtooth is louder and clearer than triangle
      },
      envelope: {
        attack: 0.02,
        decay: 0.1,
        sustain: 0.8,
        release: 0.5
      },
      volume: 5 // Increase volume to +5 dB (much louder)
    }).toDestination();

    // Set master volume to max
    Tone.getDestination().volume.value = 0;

    console.log('Synth created with volume:', synth.volume.value);
  }
  return synth;
};

function PracticeScreen() {
  const { songId } = useParams();
  const song = songs[songId] || songs['hot-cross-buns'];

  const [currentNoteIndex, setCurrentNoteIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState('normal'); // slow, normal, fast
  const [loopMode, setLoopMode] = useState(false);

  const currentNote = song.notes[currentNoteIndex];
  const currentNoteData = saxophoneFingerings[currentNote.key];

  useEffect(() => {
    // Cleanup synth on unmount
    return () => {
      if (synth) {
        synth.dispose();
        synth = null;
      }
    };
  }, []);

  const handlePrevNote = () => {
    setCurrentNoteIndex(Math.max(0, currentNoteIndex - 1));
  };

  const handleNextNote = () => {
    setCurrentNoteIndex(Math.min(song.notes.length - 1, currentNoteIndex + 1));
  };

  const handlePlayNote = async () => {
    try {
      const instrument = await getSynth(); // await the async getSynth
      const frequency = noteToFrequency[currentNote.key] || 'C4';

      instrument.triggerAttackRelease(frequency, '0.8');
      console.log('Playing note:', currentNote.key, 'at frequency:', frequency);
    } catch (error) {
      console.error('Error playing note:', error);
      alert('Audio playback failed. Please try clicking again.');
    }
  };

  const handlePlayAll = async () => {
    if (isPlaying) {
      setIsPlaying(false);
      Tone.Transport.stop();
      return;
    }

    try {
      const instrument = await getSynth(); // await the async getSynth
      setIsPlaying(true);

      const speedMultiplier = speed === 'slow' ? 2 : speed === 'fast' ? 0.5 : 1;

      // Create a sequence
      let noteIndex = 0;
      const playSequence = () => {
        if (noteIndex >= song.notes.length) {
          setIsPlaying(false);
          if (loopMode) {
            noteIndex = 0;
            setTimeout(playSequence, 500 * speedMultiplier);
          }
          return;
        }

        setCurrentNoteIndex(noteIndex);
        const note = song.notes[noteIndex];
        const frequency = noteToFrequency[note.key] || 'C4';

        // Duration based on note type
        const baseDuration = note.duration === 'whole' ? 2 :
                            note.duration === 'half' ? 1 :
                            note.duration === 'quarter' ? 0.5 : 0.25;
        const duration = baseDuration * speedMultiplier;

        console.log(`Playing note ${noteIndex + 1}: ${note.key} (${frequency}) for ${duration}s`);
        instrument.triggerAttackRelease(frequency, duration);

        noteIndex++;
        setTimeout(playSequence, (duration + 0.1) * 1000);
      };

      playSequence();
    } catch (error) {
      console.error('Error playing song:', error);
      setIsPlaying(false);
      alert('Audio playback failed. Please try again.');
    }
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
                {song.name}
              </h1>
              <p className="text-gray-600 mt-1">
                Note {currentNoteIndex + 1} of {song.notes.length}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link to="/chart" className="nav-button" title="View Fingering Chart">
              <span className="text-2xl">📊</span>
            </Link>
            <Link to="/settings" className="nav-button" title="Settings">
              <span className="text-2xl">⚙️</span>
            </Link>
          </div>
        </header>

        {/* Sheet Music Display */}
        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Sheet Music:</h2>
          <div className="bg-white p-6 rounded-lg border-2 border-gray-300 overflow-x-auto">
            {/* Simplified staff with notes */}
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
                    const isCurrent = index === currentNoteIndex;

                    // Calculate vertical position based on note (0=top line, 4=bottom line)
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
                        className="relative cursor-pointer"
                        onClick={() => setCurrentNoteIndex(index)}
                        style={{ top: `${position * 30 - 30}px` }}
                      >
                        {/* Note Head */}
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all border-3 ${
                          isCurrent
                            ? 'bg-yellow-400 border-yellow-600 shadow-lg scale-125 animate-pulse'
                            : 'bg-white border-gray-800 hover:bg-gray-100'
                        }`}>
                          <span className="text-xs font-bold">{noteData.noteName}</span>
                        </div>

                        {/* Note Number */}
                        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-bold text-gray-600">
                          {index + 1}
                        </div>

                        {/* Current indicator */}
                        {isCurrent && (
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xl">
                            ↓
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${((currentNoteIndex + 1) / song.notes.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Current Note Info */}
        {currentNoteData && (
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Fingering */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Current Note: {currentNoteData.noteName}
              </h2>
              <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-lg font-semibold text-gray-800">{currentNoteData.description}</p>
              </div>
              <SaxophoneKeyDiagram fingering={currentNoteData.fingering} />
              <button
                onClick={handlePlayNote}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl text-lg shadow-lg transition-all active:scale-95"
              >
                🔊 HEAR THIS NOTE
              </button>
            </div>

            {/* Next Notes Preview */}
            <div className="card">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Coming Up Next:</h3>
              <div className="space-y-3">
                {song.notes.slice(currentNoteIndex + 1, currentNoteIndex + 4).map((note, idx) => {
                  const noteData = saxophoneFingerings[note.key];
                  return (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                      <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center font-bold text-purple-900">
                        {currentNoteIndex + idx + 2}
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-gray-800">{noteData.noteName}</div>
                        <div className="text-sm text-gray-600">{noteData.description}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Practice Tip */}
              <div className="mt-6 p-4 bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-2">💡 Tip:</h4>
                <p className="text-gray-700">{currentNoteData.tips}</p>
              </div>
            </div>
          </div>
        )}

        {/* Playback Controls */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Practice Controls:</h2>

          {/* Main Transport Controls */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <button
              onClick={() => setCurrentNoteIndex(0)}
              className="btn-secondary text-2xl w-14 h-14"
              title="Go to start"
            >
              ⏮
            </button>
            <button
              onClick={handlePrevNote}
              className="btn-secondary text-2xl w-14 h-14"
              title="Previous note"
            >
              ◀
            </button>
            <button
              onClick={handlePlayAll}
              className={`font-bold text-xl px-8 py-4 rounded-xl shadow-lg transition-all active:scale-95 ${
                isPlaying
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
            >
              {isPlaying ? '⏸ PAUSE' : '▶️ PLAY ALL'}
            </button>
            <button
              onClick={handleNextNote}
              className="btn-secondary text-2xl w-14 h-14"
              title="Next note"
            >
              ▶
            </button>
            <button
              onClick={() => setCurrentNoteIndex(song.notes.length - 1)}
              className="btn-secondary text-2xl w-14 h-14"
              title="Go to end"
            >
              ⏭
            </button>
          </div>

          {/* Speed Control */}
          <div className="mb-6">
            <h3 className="text-center font-bold text-gray-700 mb-3">Speed:</h3>
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setSpeed('slow')}
                className={`px-6 py-3 rounded-xl font-bold transition-all ${
                  speed === 'slow'
                    ? 'bg-blue-500 text-white shadow-lg scale-110'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                🐢 SLOW
              </button>
              <button
                onClick={() => setSpeed('normal')}
                className={`px-6 py-3 rounded-xl font-bold transition-all ${
                  speed === 'normal'
                    ? 'bg-blue-500 text-white shadow-lg scale-110'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                🚶 NORMAL
              </button>
              <button
                onClick={() => setSpeed('fast')}
                className={`px-6 py-3 rounded-xl font-bold transition-all ${
                  speed === 'fast'
                    ? 'bg-blue-500 text-white shadow-lg scale-110'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                🐰 FAST
              </button>
            </div>
          </div>

          {/* Additional Options */}
          <div className="grid md:grid-cols-2 gap-4">
            <button
              onClick={() => setLoopMode(!loopMode)}
              className={`py-3 px-6 rounded-xl font-bold transition-all ${
                loopMode
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              🔁 {loopMode ? 'Loop ON' : 'Loop OFF'}
            </button>
            <button
              onClick={handlePlayNote}
              className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-xl font-bold transition-all active:scale-95"
            >
              🎯 Practice This Note
            </button>
          </div>
        </div>

        {/* Encouragement */}
        <div className="card bg-gradient-to-r from-green-100 to-blue-100 mt-6">
          <p className="text-center text-lg font-semibold text-gray-700">
            {currentNoteIndex === song.notes.length - 1
              ? '🎉 Almost done! You\'re doing great!'
              : '💪 Keep going! Take your time and practice slowly!'}
          </p>
        </div>
      </div>
    </div>
  );
}

export default PracticeScreen;
