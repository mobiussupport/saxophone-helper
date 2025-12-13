import { useState } from 'react';
import { Link } from 'react-router-dom';

function HomeScreen() {
  const [showAllSongs, setShowAllSongs] = useState(false);

  const practiceSongs = [
    { id: 'hot-cross-buns', name: 'Hot Cross Buns', difficulty: 'easy' },
    { id: 'scale-concert-bb', name: 'Scale - Concert Bb', difficulty: 'easy' },
    { id: 'jingle-bells', name: 'Jingle Bells', difficulty: 'medium', isChristmas: true },
    { id: 'mary-had-little-lamb', name: 'Mary Had a Little Lamb', difficulty: 'easy' },
    { id: 'twinkle-twinkle', name: 'Twinkle Twinkle Little Star', difficulty: 'easy' },
    { id: 'silent-night', name: 'Silent Night', difficulty: 'medium', isChristmas: true },
    { id: 'we-wish-merry-christmas', name: 'We Wish You a Merry Christmas', difficulty: 'medium', isChristmas: true },
    { id: 'ode-to-joy', name: 'Ode to Joy', difficulty: 'medium' },
    { id: 'when-saints', name: 'When the Saints Go Marching In', difficulty: 'medium' },
    { id: 'amazing-grace', name: 'Amazing Grace', difficulty: 'medium' }
  ];

  const displayedSongs = showAllSongs ? practiceSongs : practiceSongs.slice(0, 5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8 md:mb-12">
          <div className="text-6xl md:text-8xl mb-4 animate-bounce">🎷</div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Saxophone Practice Helper
          </h1>
          <p className="text-lg text-gray-600">Learn to play, one note at a time!</p>
        </header>

        {/* Main Navigation Cards */}
        <div className="space-y-4">
          {/* My Practice Songs */}
          <div className="card">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-5xl">📚</div>
              <h2 className="text-2xl font-bold text-gray-800">My Practice Songs</h2>
            </div>
            <div className="space-y-2 pl-4">
              {displayedSongs.map(song => (
                <Link
                  key={song.id}
                  to={`/preview/${song.id}`}
                  className="block p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg hover:from-purple-100 hover:to-pink-100 transition-all border-l-4 border-purple-500 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{song.isChristmas ? '🎄' : '🎵'}</span>
                      <span className="font-semibold text-gray-800">{song.name}</span>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                      song.difficulty === 'easy'
                        ? 'bg-green-200 text-green-800'
                        : 'bg-yellow-200 text-yellow-800'
                    }`}>
                      {song.difficulty}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Show More/Less Button */}
            {practiceSongs.length > 5 && (
              <div className="mt-4 text-center">
                <button
                  onClick={() => setShowAllSongs(!showAllSongs)}
                  className="px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg transition-all active:scale-95"
                >
                  {showAllSongs ? '▲ Show Less' : `▼ Show More (${practiceSongs.length - 5} more songs)`}
                </button>
              </div>
            )}
          </div>

          {/* Quick Note Finder */}
          <Link to="/finder" className="block">
            <div className="card hover:scale-105 cursor-pointer bg-gradient-to-r from-green-500 to-emerald-600 text-white">
              <div className="flex items-center gap-4">
                <div className="text-5xl">🎵</div>
                <div>
                  <h2 className="text-2xl font-bold mb-1">Quick Note Finder</h2>
                  <p className="text-green-100">Find any fingering fast</p>
                </div>
              </div>
            </div>
          </Link>

          {/* Full Fingering Chart */}
          <Link to="/chart" className="block">
            <div className="card hover:scale-105 cursor-pointer bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
              <div className="flex items-center gap-4">
                <div className="text-5xl">📊</div>
                <div>
                  <h2 className="text-2xl font-bold mb-1">Full Fingering Chart</h2>
                  <p className="text-yellow-100">See all notes at once</p>
                </div>
              </div>
            </div>
          </Link>

          {/* Settings */}
          <Link to="/settings" className="block">
            <div className="card hover:scale-105 cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="text-5xl">⚙️</div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">Settings</h2>
                  <p className="text-gray-600">Customize your practice</p>
                </div>
              </div>
            </div>
          </Link>

          {/* Help & Learning Center */}
          <Link to="/help" className="block">
            <div className="card hover:scale-105 cursor-pointer bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
              <div className="flex items-center gap-4">
                <div className="text-5xl">📚</div>
                <div>
                  <h2 className="text-2xl font-bold mb-1">Help & Learning</h2>
                  <p className="text-cyan-100">Reed care, embouchure, fingering tips & more!</p>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Footer Encouragement */}
        <div className="mt-8 text-center">
          <div className="card bg-gradient-to-r from-pink-100 to-purple-100">
            <p className="text-lg font-semibold text-gray-700">
              💪 Keep practicing! You're doing great!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeScreen;
