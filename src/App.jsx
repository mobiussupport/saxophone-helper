import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomeScreen from './screens/HomeScreen';
import FingeringChartScreen from './screens/FingeringChartScreen';
import NoteFinderScreen from './screens/NoteFinderScreen';
import PracticeScreen from './screens/PracticeScreen';
import SongPreviewScreen from './screens/SongPreviewScreen';
import SettingsScreen from './screens/SettingsScreen';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/chart" element={<FingeringChartScreen />} />
          <Route path="/finder" element={<NoteFinderScreen />} />
          <Route path="/preview/:songId" element={<SongPreviewScreen />} />
          <Route path="/practice/:songId" element={<PracticeScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
