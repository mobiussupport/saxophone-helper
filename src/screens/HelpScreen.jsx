import { Link } from 'react-router-dom';
import { useState } from 'react';

function HelpScreen() {
  const [activeSection, setActiveSection] = useState('getting-started');

  const sections = [
    { id: 'getting-started', name: 'Getting Started', icon: '🎯' },
    { id: 'app-features', name: 'App Features', icon: '✨' },
    { id: 'reeds', name: 'Reed Information', icon: '🎋' },
    { id: 'embouchure', name: 'Embouchure Techniques', icon: '😮' },
    { id: 'fingering', name: 'Fingering Techniques', icon: '👆' },
    { id: 'practice-tips', name: 'Practice Tips', icon: '💪' },
    { id: 'care', name: 'Instrument Care', icon: '🧼' },
  ];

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
                <span>📚</span>
                Help & Learning Center
              </h1>
              <p className="text-gray-600 mt-1">Everything you need to master the saxophone!</p>
            </div>
          </div>
        </header>

        <div className="grid md:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="md:col-span-1">
            <div className="card sticky top-4">
              <h2 className="text-lg font-bold text-gray-800 mb-3">Topics</h2>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full text-left p-3 rounded-lg transition-all flex items-center gap-2 ${
                      activeSection === section.id
                        ? 'bg-purple-500 text-white font-semibold shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <span className="text-xl">{section.icon}</span>
                    <span className="text-sm">{section.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3 space-y-6">
            {activeSection === 'getting-started' && <GettingStarted />}
            {activeSection === 'app-features' && <AppFeatures />}
            {activeSection === 'reeds' && <ReedInformation />}
            {activeSection === 'embouchure' && <EmbouchureTechniques />}
            {activeSection === 'fingering' && <FingeringTechniques />}
            {activeSection === 'practice-tips' && <PracticeTips />}
            {activeSection === 'care' && <InstrumentCare />}
          </div>
        </div>
      </div>
    </div>
  );
}

function GettingStarted() {
  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span>🎯</span> Getting Started
      </h2>

      <div className="space-y-4">
        <Section title="Welcome to Saxophone Practice Helper!">
          <p>This app is designed to help you learn and practice the alto saxophone. Whether you're just starting out in 6th grade band or looking to improve your skills, this app has everything you need!</p>
        </Section>

        <Section title="Quick Start Guide">
          <ol className="list-decimal list-inside space-y-2 ml-4">
            <li><strong>Choose a Song:</strong> From the home screen, pick one of the practice songs. Start with the green (easy) ones!</li>
            <li><strong>Preview the Song:</strong> See all the notes in the song and what fingerings you'll need.</li>
            <li><strong>Start Practicing:</strong> Follow the highlighted notes and practice each one.</li>
            <li><strong>Use the Fingering Chart:</strong> If you forget a fingering, check the full chart anytime.</li>
            <li><strong>Find Notes Quickly:</strong> Use the Note Finder to look up any specific note.</li>
          </ol>
        </Section>

        <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-4 rounded-lg border-l-4 border-blue-500">
          <p className="font-semibold text-gray-800 mb-2">💡 Pro Tip:</p>
          <p className="text-gray-700">Start slow! Use the speed control to practice at a comfortable pace, then gradually speed up as you get better.</p>
        </div>
      </div>
    </div>
  );
}

function AppFeatures() {
  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>✨</span> App Features
        </h2>

        <div className="space-y-4">
          <FeatureBox
            icon="📚"
            title="My Practice Songs"
            description="Browse 10 beginner-friendly songs including classics and Christmas favorites. Songs are color-coded by difficulty: green for easy, yellow for medium."
          />

          <FeatureBox
            icon="👁️"
            title="Song Preview"
            description="Before practicing, see the entire song on a musical staff. View all notes, check difficulty, and see which fingerings you'll need."
          />

          <FeatureBox
            icon="🎵"
            title="Practice Mode"
            description="Interactive practice with real-time note highlighting, fingering diagrams, and playback controls. Adjust speed, loop sections, and step through notes."
          />

          <FeatureBox
            icon="📊"
            title="Full Fingering Chart"
            description="Complete visual guide to all saxophone fingerings. Click any note to see detailed fingering, tips, and difficulty level. Perfect for reference!"
          />

          <FeatureBox
            icon="🔍"
            title="Quick Note Finder"
            description="Need to find a specific note fast? Use the Note Finder to instantly see the fingering for any note."
          />

          <FeatureBox
            icon="⚙️"
            title="Settings"
            description="Customize your experience with saxophone type selection, volume control, and display preferences."
          />
        </div>
      </div>
    </div>
  );
}

function ReedInformation() {
  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>🎋</span> Reed Information
        </h2>

        <Section title="What is a Reed?">
          <p>The reed is a thin piece of cane (wood) that vibrates when you blow air over it, creating the sound in your saxophone. Taking care of your reed is essential for good tone quality!</p>
        </Section>

        <Section title="Reed Strengths">
          <div className="bg-blue-50 p-4 rounded-lg">
            <ul className="space-y-2">
              <li><strong>1.5 - 2.0:</strong> ⭐ Best for beginners! Easier to play but won't last as long.</li>
              <li><strong>2.5:</strong> ⭐⭐ Intermediate level. Good balance of ease and tone quality.</li>
              <li><strong>3.0+:</strong> ⭐⭐⭐ Advanced. Harder to play but produces richer tone.</li>
            </ul>
            <div className="mt-3 p-3 bg-green-100 rounded">
              <p className="font-semibold text-green-800">🎯 Recommended for 6th Grade: Start with 2.0 or 2.5</p>
            </div>
          </div>
        </Section>

        <Section title="Popular Reed Brands">
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li><strong>Rico (Orange Box):</strong> Most popular for beginners, affordable</li>
            <li><strong>Rico Royal:</strong> Slightly better quality than standard Rico</li>
            <li><strong>Vandoren:</strong> Higher quality, more consistent (but more expensive)</li>
            <li><strong>D'Addario:</strong> Good quality, widely available</li>
          </ul>
        </Section>

        <Section title="Reed Care Tips">
          <div className="space-y-3">
            <TipBox
              icon="💧"
              title="Before Playing"
              text="Soak your reed in your mouth for 1-2 minutes before playing. This softens the cane and helps it vibrate better."
            />
            <TipBox
              icon="🧹"
              title="After Playing"
              text="Rinse your reed with clean water, wipe it gently with a cloth, and store it in a reed case or on a flat surface to dry."
            />
            <TipBox
              icon="🔄"
              title="Rotation"
              text="Rotate between 3-4 reeds. This gives each reed time to dry completely and extends their lifespan."
            />
            <TipBox
              icon="❌"
              title="When to Replace"
              text="Replace reeds when they chip, crack, turn dark brown/black, or produce a fuzzy/weak sound. Typically every 2-4 weeks with regular practice."
            />
          </div>
        </Section>
      </div>
    </div>
  );
}

function EmbouchureTechniques() {
  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>😮</span> Embouchure Techniques
        </h2>

        <Section title="What is Embouchure?">
          <p>Embouchure (pronounced "OM-buh-shure") is how you shape your mouth and facial muscles when playing. Good embouchure is the foundation of good tone!</p>
        </Section>

        <Section title="The Perfect Embouchure - Step by Step">
          <div className="space-y-4">
            <StepBox
              number="1"
              title="Say 'OOO'"
              description="Shape your mouth like you're saying 'ooo' - your lips should be slightly rounded and pushed forward."
            />
            <StepBox
              number="2"
              title="Bottom Lip Position"
              description="Roll your bottom lip slightly over your bottom teeth - about 1/4 inch of red lip should cover your teeth."
            />
            <StepBox
              number="3"
              title="Top Teeth Placement"
              description="Rest your top teeth on the mouthpiece, about 1/2 inch from the tip. Your top teeth should touch the mouthpiece, NOT your top lip."
            />
            <StepBox
              number="4"
              title="Corner Muscles"
              description="Firm up the corners of your mouth - pull them back slightly and in, like you're starting to smile. This creates a seal."
            />
            <StepBox
              number="5"
              title="Chin Position"
              description="Keep your chin flat and pointed down. Avoid bunching it up! Imagine saying 'toe' - that's the chin position."
            />
          </div>
        </Section>

        <Section title="Air Support">
          <div className="bg-gradient-to-r from-orange-100 to-yellow-100 p-4 rounded-lg space-y-3">
            <h4 className="font-bold text-gray-800 flex items-center gap-2">
              <span>💨</span> Breathing Technique
            </h4>
            <ul className="space-y-2 ml-4">
              <li><strong>Breathe from your belly:</strong> Your stomach should expand when you inhale, not your chest.</li>
              <li><strong>Fast air:</strong> Imagine blowing out birthday candles - use fast, warm air.</li>
              <li><strong>Steady stream:</strong> Keep the air consistent and strong throughout the note.</li>
              <li><strong>Support from below:</strong> Use your diaphragm (stomach muscles) to push the air out steadily.</li>
            </ul>
          </div>
        </Section>

        <Section title="Common Embouchure Problems">
          <div className="space-y-3">
            <ProblemSolution
              problem="Squeaking"
              solution="Too much bottom lip or biting too hard with top teeth. Relax slightly and use more bottom lip cushion."
            />
            <ProblemSolution
              problem="Airy/Fuzzy Sound"
              solution="Not enough pressure or air is leaking. Firm up corners of mouth and check your bottom lip position."
            />
            <ProblemSolution
              problem="Jaw/Lip Fatigue"
              solution="You're working too hard! Relax your embouchure and let the air do the work. Take breaks during practice."
            />
            <ProblemSolution
              problem="Low Notes Won't Speak"
              solution="Loosen embouchure slightly and use more air. Drop your jaw a tiny bit."
            />
            <ProblemSolution
              problem="High Notes Won't Speak"
              solution="Firm up corners slightly and use faster air. Don't bite - support with air!"
            />
          </div>
        </Section>
      </div>
    </div>
  );
}

function FingeringTechniques() {
  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>👆</span> Fingering Techniques
        </h2>

        <Section title="Proper Hand Position">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-bold text-blue-900 mb-2">🖐️ Left Hand</h4>
              <ul className="space-y-1 text-sm">
                <li><strong>Thumb:</strong> On the thumb rest (back of sax) and octave key when needed</li>
                <li><strong>Index (1):</strong> On the B key (top hole)</li>
                <li><strong>Middle (2):</strong> On the A key (middle hole)</li>
                <li><strong>Ring (3):</strong> On the G key (bottom hole)</li>
                <li><strong>Pinky:</strong> Rests near the side keys (G#, C#, B, Bb)</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-bold text-purple-900 mb-2">🖐️ Right Hand</h4>
              <ul className="space-y-1 text-sm">
                <li><strong>Thumb:</strong> Under the thumb rest for support</li>
                <li><strong>Index (1):</strong> On the F key (top hole)</li>
                <li><strong>Middle (2):</strong> On the E key (middle hole)</li>
                <li><strong>Ring (3):</strong> On the D key (bottom hole)</li>
                <li><strong>Pinky:</strong> Rests near the side keys (C, Eb, low Bb, low C)</li>
              </ul>
            </div>
          </div>
        </Section>

        <Section title="Finger Position Tips">
          <div className="space-y-3">
            <TipBox
              icon="🎯"
              title="Curved Fingers"
              description="Keep your fingers naturally curved, like you're holding a tennis ball. Don't flatten them out!"
            />
            <TipBox
              icon="🪶"
              title="Light Touch"
              description="Press keys gently but firmly. You don't need to slam them - just close the holes completely."
            />
            <TipBox
              icon="📍"
              title="Finger Pads"
              description="Use the fleshy pads of your fingertips, not the very tips. This creates a better seal."
            />
            <TipBox
              icon="⚡"
              title="Stay Close"
              description="Keep your fingers hovering just above the keys when not in use. Don't lift them high!"
            />
            <TipBox
              icon="🤝"
              title="Both Hands Together"
              description="Both hands should move in sync. Practice coordination with scales and exercises."
            />
          </div>
        </Section>

        <Section title="Smooth Fingering Transitions">
          <div className="bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-lg space-y-3">
            <h4 className="font-bold text-gray-800">Making Notes Flow Smoothly:</h4>
            <ol className="list-decimal list-inside space-y-2 ml-4">
              <li><strong>Prepare in advance:</strong> Think about the next note before you play it</li>
              <li><strong>Minimal movement:</strong> Move only the fingers that need to change</li>
              <li><strong>Simultaneous motion:</strong> When multiple fingers move, move them together</li>
              <li><strong>Practice slowly:</strong> Slow practice builds muscle memory for smooth transitions</li>
              <li><strong>Keep air steady:</strong> Don't stop your air when changing fingerings</li>
            </ol>
          </div>
        </Section>

        <Section title="Tricky Fingering Combinations">
          <div className="space-y-3">
            <div className="bg-yellow-50 p-3 rounded-lg border-l-4 border-yellow-500">
              <p className="font-semibold text-yellow-900">C to D (and back)</p>
              <p className="text-sm text-yellow-800">Practice lifting all three left-hand fingers together, then adding right-hand fingers. Move as one unit!</p>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg border-l-4 border-yellow-500">
              <p className="font-semibold text-yellow-900">B to C (crossing the break)</p>
              <p className="text-sm text-yellow-800">Add the octave key with your left thumb while changing to C fingering. This takes practice - go slow!</p>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg border-l-4 border-yellow-500">
              <p className="font-semibold text-yellow-900">Palm keys (high D, E, F)</p>
              <p className="text-sm text-yellow-800">Use the side of your left index finger. Keep left-hand base keys down. These notes need extra practice!</p>
            </div>
          </div>
        </Section>

        <Section title="Practice Exercises for Better Fingers">
          <ul className="space-y-2 ml-4">
            <li><strong>Long Tones:</strong> Hold each note for 8 counts - builds finger muscle memory</li>
            <li><strong>Slow Scales:</strong> Practice Concert Bb scale (your C major) slowly and evenly</li>
            <li><strong>Finger Patterns:</strong> Practice 1-2-3-1-2-3 patterns on different notes</li>
            <li><strong>Interval Practice:</strong> Jump between notes (C to G, G to C) to build coordination</li>
          </ul>
        </Section>
      </div>
    </div>
  );
}

function PracticeTips() {
  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>💪</span> Practice Tips
        </h2>

        <Section title="How to Practice Effectively">
          <div className="space-y-3">
            <TipBox
              icon="⏰"
              title="Consistent Practice Time"
              description="Practice 20-30 minutes daily is better than 2 hours once a week. Consistency builds skill!"
            />
            <TipBox
              icon="🎯"
              title="Set Specific Goals"
              description="Instead of 'practice saxophone,' set goals like 'learn Hot Cross Buns' or 'master the C to D transition.'"
            />
            <TipBox
              icon="🐢"
              title="Start Slow"
              description="Use the app's slow speed setting. Perfect practice makes perfect - speed comes later!"
            />
            <TipBox
              icon="📝"
              title="Keep a Practice Log"
              description="Track what you practiced and for how long. Celebrate your progress!"
            />
            <TipBox
              icon="🎵"
              title="Mix It Up"
              description="Spend time on songs, scales, and fingering exercises. Variety keeps practice interesting!"
            />
          </div>
        </Section>

        <Section title="30-Minute Practice Routine">
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-4 rounded-lg space-y-2">
            <div className="flex items-start gap-3">
              <span className="text-2xl">1️⃣</span>
              <div>
                <p className="font-bold">Warm Up (5 min)</p>
                <p className="text-sm text-gray-700">Long tones on B, A, G. Hold each for 8 counts.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">2️⃣</span>
              <div>
                <p className="font-bold">Scales (5 min)</p>
                <p className="text-sm text-gray-700">Concert Bb scale (your C major) - slow and steady.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">3️⃣</span>
              <div>
                <p className="font-bold">Review Old Songs (10 min)</p>
                <p className="text-sm text-gray-700">Polish songs you already know - build confidence!</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">4️⃣</span>
              <div>
                <p className="font-bold">Learn New Material (8 min)</p>
                <p className="text-sm text-gray-700">Work on a new song or difficult section - slow practice!</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">5️⃣</span>
              <div>
                <p className="font-bold">Fun Time (2 min)</p>
                <p className="text-sm text-gray-700">Play your favorite song or improvise - enjoy yourself!</p>
              </div>
            </div>
          </div>
        </Section>

        <Section title="Motivation Tips">
          <ul className="space-y-2 ml-4 list-disc list-inside">
            <li>Play songs you like - music should be fun!</li>
            <li>Practice with friends - make it social</li>
            <li>Record yourself to hear improvement</li>
            <li>Set small rewards for meeting practice goals</li>
            <li>Remember: Every expert was once a beginner!</li>
          </ul>
        </Section>
      </div>
    </div>
  );
}

function InstrumentCare() {
  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>🧼</span> Instrument Care
        </h2>

        <Section title="Daily Maintenance">
          <div className="space-y-3">
            <CareStep
              icon="💧"
              title="Before Playing"
              steps={[
                "Wash your hands",
                "Soak your reed in your mouth",
                "Assemble carefully - don't bend keys!"
              ]}
            />
            <CareStep
              icon="🧹"
              title="After Playing"
              steps={[
                "Remove reed, rinse, and dry",
                "Swab out the inside with a cleaning swab",
                "Wipe down the outside with a soft cloth",
                "Remove moisture from neck and mouthpiece",
                "Store properly in case"
              ]}
            />
          </div>
        </Section>

        <Section title="Weekly Maintenance">
          <ul className="space-y-2 ml-4 list-disc list-inside">
            <li>Wash mouthpiece with warm soapy water</li>
            <li>Clean neck with neck cleaner brush</li>
            <li>Check pads for wear or sticking</li>
            <li>Inspect cork on neck - should be smooth</li>
          </ul>
        </Section>

        <Section title="Professional Maintenance">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="font-semibold text-blue-900 mb-2">Take your saxophone to a repair shop once a year for:</p>
            <ul className="space-y-1 ml-4 list-disc list-inside text-sm">
              <li>Complete cleaning and adjustment (COA)</li>
              <li>Pad replacement if needed</li>
              <li>Cork replacement</li>
              <li>Spring adjustments</li>
              <li>General regulation</li>
            </ul>
          </div>
        </Section>

        <Section title="Common Problems & Solutions">
          <div className="space-y-3">
            <ProblemSolution
              problem="Sticky Pads"
              solution="Place cigarette paper or dollar bill between pad and tone hole, press key, pull paper out. Repeat until unstuck. If persistent, see a technician."
            />
            <ProblemSolution
              problem="Water in Tone Holes"
              solution="Normal! Tilt saxophone to drain, or use a small piece of cigarette paper to absorb moisture."
            />
            <ProblemSolution
              problem="Cork Too Tight/Loose"
              solution="Too tight: Apply cork grease. Too loose: Wrap with teflon tape or see repair technician."
            />
            <ProblemSolution
              problem="Key Won't Stay Down"
              solution="Spring problem - see a repair technician. Don't try to fix springs yourself!"
            />
          </div>
        </Section>

        <Section title="Storage Tips">
          <div className="bg-green-50 p-4 rounded-lg">
            <ul className="space-y-2">
              <li>✅ Always store in case when not playing</li>
              <li>✅ Keep case latched - prevents accidents</li>
              <li>✅ Store in room temperature, dry environment</li>
              <li>❌ Never leave in hot car or direct sunlight</li>
              <li>❌ Don't store with reed on mouthpiece</li>
              <li>❌ Avoid extreme temperature changes</li>
            </ul>
          </div>
        </Section>
      </div>
    </div>
  );
}

// Helper Components
function Section({ title, children }) {
  return (
    <div className="mb-4">
      <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
      <div className="text-gray-700">{children}</div>
    </div>
  );
}

function FeatureBox({ icon, title, description }) {
  return (
    <div className="flex gap-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-l-4 border-purple-500">
      <div className="text-3xl">{icon}</div>
      <div>
        <h4 className="font-bold text-gray-800">{title}</h4>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
}

function TipBox({ icon, title, text, description }) {
  return (
    <div className="flex gap-3 p-3 bg-blue-50 rounded-lg">
      <div className="text-2xl">{icon}</div>
      <div>
        <h4 className="font-bold text-blue-900">{title}</h4>
        <p className="text-sm text-gray-700">{description || text}</p>
      </div>
    </div>
  );
}

function StepBox({ number, title, description }) {
  return (
    <div className="flex gap-3 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-l-4 border-green-500">
      <div className="flex-shrink-0 w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
        {number}
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-gray-800 mb-1">{title}</h4>
        <p className="text-sm text-gray-700">{description}</p>
      </div>
    </div>
  );
}

function ProblemSolution({ problem, solution }) {
  return (
    <div className="bg-orange-50 p-3 rounded-lg border-l-4 border-orange-500">
      <p className="font-semibold text-orange-900 mb-1">❓ {problem}</p>
      <p className="text-sm text-gray-700">✅ {solution}</p>
    </div>
  );
}

function CareStep({ icon, title, steps }) {
  return (
    <div className="bg-purple-50 p-4 rounded-lg">
      <h4 className="font-bold text-purple-900 mb-2 flex items-center gap-2">
        <span className="text-xl">{icon}</span>
        {title}
      </h4>
      <ul className="space-y-1 ml-8 list-disc list-inside text-sm">
        {steps.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ul>
    </div>
  );
}

export default HelpScreen;
