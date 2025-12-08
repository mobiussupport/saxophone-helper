import { useState } from 'react';
import { Link } from 'react-router-dom';

function SettingsScreen() {
  const [settings, setSettings] = useState({
    instrument: 'alto',
    volume: 80,
    tone: 'bright',
    showNoteNames: true,
    showFingering: true,
    highlightCurrentNote: true,
    showMeasureNumbers: true,
    showPianoReference: false,
    bigButtons: true,
  });

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  // Mock practice stats
  const stats = {
    thisWeek: 45,
    songssPracticed: 3,
    notesLearned: 12,
    daysPracticed: 4,
    totalDays: 7,
    streak: 3,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Link to="/" className="nav-button">
              <span className="text-2xl">⬅️</span>
            </Link>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 flex items-center gap-3">
                <span>⚙️</span>
                Settings
              </h1>
            </div>
          </div>
          <Link to="/" className="nav-button">
            <span className="text-2xl">🏠</span>
          </Link>
        </header>

        {/* Instrument Setup */}
        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">🎷 Instrument Setup:</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Saxophone Type:
              </label>
              <select
                value={settings.instrument}
                onChange={(e) => updateSetting('instrument', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg font-semibold focus:border-blue-500 focus:outline-none"
              >
                <option value="alto">Alto Saxophone (Most Common)</option>
                <option value="tenor">Tenor Saxophone</option>
                <option value="soprano">Soprano Saxophone</option>
                <option value="baritone">Baritone Saxophone</option>
              </select>
              <p className="text-sm text-gray-600 mt-1">
                Most beginners use Alto Saxophone
              </p>
            </div>
          </div>
        </div>

        {/* Sound Settings */}
        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">🔊 Sound:</h2>
          <div className="space-y-4">
            {/* Volume */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Volume: {settings.volume}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.volume}
                onChange={(e) => updateSetting('volume', parseInt(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Tone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Tone Quality:
              </label>
              <select
                value={settings.tone}
                onChange={(e) => updateSetting('tone', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg font-semibold focus:border-blue-500 focus:outline-none"
              >
                <option value="bright">Bright (Jazz)</option>
                <option value="warm">Warm (Classical)</option>
                <option value="mellow">Mellow (Smooth)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Display Options */}
        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">👁️ Display Options:</h2>
          <div className="space-y-3">
            <ToggleOption
              label="Show note names on staff"
              checked={settings.showNoteNames}
              onChange={(val) => updateSetting('showNoteNames', val)}
            />
            <ToggleOption
              label="Show fingering with each note"
              checked={settings.showFingering}
              onChange={(val) => updateSetting('showFingering', val)}
            />
            <ToggleOption
              label="Highlight current note in yellow"
              checked={settings.highlightCurrentNote}
              onChange={(val) => updateSetting('highlightCurrentNote', val)}
            />
            <ToggleOption
              label="Show measure numbers"
              checked={settings.showMeasureNumbers}
              onChange={(val) => updateSetting('showMeasureNumbers', val)}
            />
            <ToggleOption
              label="Show piano keys reference"
              checked={settings.showPianoReference}
              onChange={(val) => updateSetting('showPianoReference', val)}
            />
            <ToggleOption
              label="Big buttons (easier for phone)"
              checked={settings.bigButtons}
              onChange={(val) => updateSetting('bigButtons', val)}
            />
          </div>
        </div>

        {/* Practice Stats */}
        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">📊 Practice Stats:</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-blue-100 to-blue-200 p-4 rounded-lg">
              <div className="text-3xl font-bold text-blue-900">{stats.thisWeek} min</div>
              <div className="text-sm text-blue-800">This week</div>
              <div className="mt-2">
                {stats.thisWeek >= 60 ? '🌟 Great job!' : '💪 Keep going!'}
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-100 to-green-200 p-4 rounded-lg">
              <div className="text-3xl font-bold text-green-900">{stats.songssPracticed}</div>
              <div className="text-sm text-green-800">Songs practiced</div>
            </div>

            <div className="bg-gradient-to-r from-purple-100 to-purple-200 p-4 rounded-lg">
              <div className="text-3xl font-bold text-purple-900">{stats.notesLearned}</div>
              <div className="text-sm text-purple-800">Notes learned</div>
            </div>

            <div className="bg-gradient-to-r from-yellow-100 to-yellow-200 p-4 rounded-lg">
              <div className="text-3xl font-bold text-yellow-900">
                {stats.daysPracticed}/{stats.totalDays}
              </div>
              <div className="text-sm text-yellow-800">Days practiced this week</div>
            </div>
          </div>

          {/* Streak */}
          <div className="mt-4 p-4 bg-gradient-to-r from-orange-100 to-red-100 rounded-lg text-center">
            <div className="text-2xl font-bold text-orange-900">
              🔥 {stats.streak} Day Streak!
            </div>
            <div className="text-sm text-orange-800">Keep practicing every day!</div>
          </div>

          <button className="w-full mt-4 btn-primary">
            📈 See Full Progress Report
          </button>
        </div>

        {/* Help & Info */}
        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">❓ Help & Info:</h2>
          <div className="space-y-2">
            <HelpButton icon="📖" text="How to use this app" />
            <HelpButton icon="🎺" text="Saxophone basics for beginners" />
            <HelpButton icon="🎵" text="Reading music notation guide" />
            <HelpButton icon="👥" text="Share with band friends" />
            <HelpButton icon="🐛" text="Report a problem" />
            <HelpButton icon="ℹ️" text="About this app" />
          </div>
        </div>

        {/* App Info */}
        <div className="card bg-gradient-to-r from-gray-100 to-gray-200 text-center">
          <div className="text-4xl mb-2">🎷</div>
          <div className="font-bold text-gray-800">Saxophone Practice Helper</div>
          <div className="text-sm text-gray-600 mt-1">Version 1.0.0</div>
          <div className="text-sm text-gray-600 mt-2">
            Made with ❤️ for young musicians
          </div>
        </div>
      </div>
    </div>
  );
}

// Toggle Option Component
function ToggleOption({ label, checked, onChange }) {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <span className="text-gray-800 font-medium">{label}</span>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-14 h-8 rounded-full transition-colors ${
          checked ? 'bg-green-500' : 'bg-gray-300'
        }`}
      >
        <div
          className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform ${
            checked ? 'translate-x-7' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

// Help Button Component
function HelpButton({ icon, text }) {
  return (
    <button className="w-full flex items-center gap-3 p-4 bg-white hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-300 rounded-lg transition-all text-left">
      <span className="text-2xl">{icon}</span>
      <span className="font-semibold text-gray-800">{text}</span>
      <span className="ml-auto text-gray-400">→</span>
    </button>
  );
}

export default SettingsScreen;
