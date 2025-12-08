// Visual diagram of saxophone keys showing which ones to press
function SaxophoneKeyDiagram({ fingering }) {
  if (!fingering) return null;

  const { leftHand, rightHand, octave, pinky, palm } = fingering;

  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 p-6 rounded-xl border-2 border-gray-300">
      <div className="space-y-6">
        {/* Octave Key */}
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="text-xs font-bold text-gray-600 mb-2">OCTAVE KEY</div>
            <div className={`w-12 h-12 rounded-full border-4 flex items-center justify-center transition-all ${
              octave
                ? 'bg-purple-500 border-purple-700 shadow-lg'
                : 'bg-white border-gray-400'
            }`}>
              {octave && <span className="text-white font-bold text-xl">✓</span>}
            </div>
            <div className="text-xs text-gray-600 mt-2">
              {octave ? '(Left Thumb)' : '(Not Used)'}
            </div>
          </div>
        </div>

        {/* Main Keys Layout */}
        <div className="grid grid-cols-2 gap-8">
          {/* Left Hand */}
          <div className="space-y-4">
            <div className="text-center font-bold text-gray-700 mb-3">LEFT HAND</div>

            {/* Palm Keys (if used) */}
            {(palm?.palm_D || palm?.palm_Eb || palm?.palm_F || palm?.side_C) && (
              <div className="mb-4 p-3 bg-purple-100 rounded-lg">
                <div className="text-xs font-bold text-purple-900 mb-2 text-center">PALM KEYS</div>
                <div className="flex justify-center gap-2">
                  <PalmKey label="D" pressed={palm.palm_D} />
                  <PalmKey label="E♭" pressed={palm.palm_Eb} />
                  <PalmKey label="F" pressed={palm.palm_F} />
                  <PalmKey label="C" pressed={palm.side_C} />
                </div>
              </div>
            )}

            {/* Main Left Hand Keys */}
            <KeyButton
              label="1"
              finger="Index"
              pressed={leftHand.L1}
            />
            <KeyButton
              label="2"
              finger="Middle"
              pressed={leftHand.L2}
            />
            <KeyButton
              label="3"
              finger="Ring"
              pressed={leftHand.L3}
            />

            {/* Left Pinky Keys */}
            {Object.keys(pinky).length > 0 && (
              <div className="mt-3 p-2 bg-blue-100 rounded">
                <div className="text-xs font-bold text-blue-900 mb-2">Left Pinky:</div>
                {pinky.low_Bb && <div className="text-xs text-blue-800">• Low B♭ key</div>}
                {pinky.low_B && <div className="text-xs text-blue-800">• Low B key</div>}
                {pinky.low_C && <div className="text-xs text-blue-800">• Low C key</div>}
              </div>
            )}
          </div>

          {/* Right Hand */}
          <div className="space-y-4">
            <div className="text-center font-bold text-gray-700 mb-3">RIGHT HAND</div>

            <KeyButton
              label="1"
              finger="Index"
              pressed={rightHand.R1}
            />
            <KeyButton
              label="2"
              finger="Middle"
              pressed={rightHand.R2}
            />
            <KeyButton
              label="3"
              finger="Ring"
              pressed={rightHand.R3}
            />

            {/* Right Side Keys */}
            {rightHand.side_Bb && (
              <div className="mt-3 p-2 bg-blue-100 rounded">
                <div className="text-xs font-bold text-blue-900 mb-2">Side Key:</div>
                <div className="text-xs text-blue-800">• B♭ side key</div>
              </div>
            )}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 pt-4 border-t border-gray-400">
          <div className="flex justify-around text-xs">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-green-500 border-2 border-green-700"></div>
              <span className="text-gray-700">= Press Down</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-white border-2 border-gray-400"></div>
              <span className="text-gray-700">= Don't Press</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Individual Key Button Component
function KeyButton({ label, finger, pressed }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 text-right">
        <div className="text-sm font-semibold text-gray-700">{finger}</div>
        <div className="text-xs text-gray-500">finger</div>
      </div>
      <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center font-bold text-lg transition-all shadow-md ${
        pressed
          ? 'bg-green-500 border-green-700 text-white scale-110'
          : 'bg-white border-gray-400 text-gray-400'
      }`}>
        {label}
      </div>
      <div className="flex-1">
        <div className={`text-xs font-bold ${pressed ? 'text-green-700' : 'text-gray-400'}`}>
          {pressed ? 'PRESS' : 'UP'}
        </div>
      </div>
    </div>
  );
}

// Palm Key Component
function PalmKey({ label, pressed }) {
  return (
    <div className="text-center">
      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all ${
        pressed
          ? 'bg-purple-500 border-purple-700 text-white'
          : 'bg-white border-gray-400 text-gray-400'
      }`}>
        {label}
      </div>
    </div>
  );
}

export default SaxophoneKeyDiagram;
