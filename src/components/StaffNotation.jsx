// Simplified staff notation component (not using Vexflow for now)
function StaffNotation({ highlightedNote, notes = [] }) {
  // Staff line positions (from top to bottom)
  const staffLines = [
    { name: 'F', line: 1 },
    { name: 'E', space: 1 },
    { name: 'D', line: 2 },
    { name: 'C', space: 2 },
    { name: 'B', line: 3 },
    { name: 'A', space: 3 },
    { name: 'G', line: 4 },
  ];

  // Get note position (positions from top: 0=top line F, 4=bottom line E)
  const getNotePosition = (noteKey) => {
    const noteMap = {
      // Below staff
      'low-C': { position: 5.5, type: 'below', name: 'C' },
      'low-D': { position: 5, type: 'below', name: 'D' },
      // On staff - counting from TOP (0) to BOTTOM (4)
      'E': { position: 4, type: 'line', name: 'E' },      // Line 1 (bottom)
      'F': { position: 3.5, type: 'space', name: 'F' },   // Space 1
      'G': { position: 3, type: 'line', name: 'G' },      // Line 2
      'A': { position: 2.5, type: 'space', name: 'A' },   // Space 2
      'B': { position: 2, type: 'line', name: 'B' },      // Line 3 (middle)
      'C': { position: 1.5, type: 'space', name: 'C' },   // Space 3
      'D': { position: 1, type: 'line', name: 'D' },      // Line 4
      'D-high': { position: 1, type: 'line', name: 'D' }, // Line 4 (same as D)
      'E-high': { position: 0.5, type: 'space', name: 'E' }, // Space 4
      'F-high': { position: 0, type: 'line', name: 'F' }, // Line 5 (top)
      // Above staff
      'G-high': { position: -0.5, type: 'above', name: 'G' },
      'A-high': { position: -1, type: 'above', name: 'A' },
    };
    return noteMap[noteKey] || noteMap['G'];
  };

  const notePos = highlightedNote ? getNotePosition(highlightedNote) : null;

  return (
    <div className="relative bg-white p-8 rounded-lg">
      {/* Treble Clef Symbol */}
      <div className="absolute left-2 top-1/2 transform -translate-y-1/2 text-6xl text-gray-700">
        𝄞
      </div>

      {/* Staff Lines */}
      <div className="ml-20 relative" style={{ height: '200px' }}>
        {[0, 1, 2, 3, 4].map((lineIndex) => (
          <div
            key={lineIndex}
            className="absolute w-full border-t-2 border-gray-800"
            style={{ top: `${lineIndex * 40 + 20}px` }}
          />
        ))}

        {/* Ledger Lines for notes above/below staff */}
        {notePos && (
          <>
            {/* Ledger line for G-high (above staff) */}
            {notePos.position === -0.5 && (
              <div
                className="absolute border-t-2 border-gray-800"
                style={{
                  top: `${-0.5 * 40 + 20 + 20}px`,
                  left: '47%',
                  width: '60px'
                }}
              />
            )}
            {/* Ledger line for A-high (above staff) - uses same ledger line as G-high */}
            {notePos.position === -1 && (
              <div
                className="absolute border-t-2 border-gray-800"
                style={{
                  top: `${-0.5 * 40 + 20 + 20}px`,
                  left: '47%',
                  width: '60px'
                }}
              />
            )}
            {/* Ledger line for low-D (below staff) */}
            {notePos.position === 5 && (
              <div
                className="absolute border-t-2 border-gray-800"
                style={{
                  top: `${5 * 40 + 20}px`,
                  left: '47%',
                  width: '60px'
                }}
              />
            )}
            {/* Ledger line for low-C (below staff) - uses same ledger line as low-D */}
            {notePos.position === 5.5 && (
              <div
                className="absolute border-t-2 border-gray-800"
                style={{
                  top: `${5 * 40 + 20}px`,
                  left: '47%',
                  width: '60px'
                }}
              />
            )}
          </>
        )}

        {/* Highlighted Note */}
        {notePos && (
          <div
            className="absolute transition-all duration-300"
            style={{
              left: '50%',
              transform: 'translateX(-50%)',
              top: notePos.type === 'line'
                ? `${notePos.position * 40 + 20}px`
                : `${notePos.position * 40 + 20 + 20}px`,
            }}
          >
            {/* Note Head */}
            <div className="relative">
              <div className="w-12 h-12 bg-yellow-400 border-4 border-yellow-600 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <span className="text-xs font-bold text-gray-800">{notePos.name}</span>
              </div>
              {/* Stem (if not on middle line) */}
              {notePos.position !== 2 && (
                <div className="absolute top-1/2 right-0 w-1 bg-yellow-600 h-16 transform -translate-y-1/2" />
              )}
            </div>
          </div>
        )}

        {/* Multiple Notes (for practice view) */}
        {notes.length > 0 && (
          <div className="absolute inset-0 flex items-center justify-around px-4">
            {notes.map((note, index) => {
              const pos = getNotePosition(note.key);
              return (
                <div
                  key={index}
                  className="relative"
                  style={{
                    top: pos.type === 'line'
                      ? `${pos.position * 40 - 60}px`
                      : `${pos.position * 40 - 40}px`,
                  }}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-3 ${
                    note.isCurrent
                      ? 'bg-yellow-400 border-yellow-600 shadow-lg scale-125'
                      : 'bg-white border-gray-800'
                  }`}>
                    <span className="text-xs font-bold">{pos.name}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Note Name Label */}
      {highlightedNote && notePos && (
        <div className="text-center mt-4">
          <span className="inline-block px-4 py-2 bg-yellow-100 border-2 border-yellow-400 rounded-lg font-bold text-gray-800">
            This is: {notePos.name}
          </span>
        </div>
      )}
    </div>
  );
}

export default StaffNotation;
