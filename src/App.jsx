import React, { useState } from 'react';
import Header from './components/Header';
import RightSidebar from './components/RightSidebar';
import GeofencePanel from './components/geofence/GeofencePanel';
import CrewFinderPanel from './components/CrewFinderPanel';
import BroadcastPanel from './components/BroadcastPanel';

const TAB_MAP = {
  'CREW FINDER': CrewFinderPanel,
  'GEOFENCE': GeofencePanel,
  'BROADCAST': BroadcastPanel,
};

export default function App() {
  const [activeTab, setActiveTab] = useState('GEOFENCE');
  const ActivePanel = TAB_MAP[activeTab] || GeofencePanel;

  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ backgroundColor: '#E8F2FB' }}>
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex flex-1 overflow-hidden">
        {/* Main content */}
        <main className="flex-1 overflow-hidden flex flex-col min-w-0">
          <ActivePanel />
        </main>

        {/* Right sidebar — crew finder / home only */}
        {activeTab === 'CREW FINDER' && <RightSidebar />}
      </div>
    </div>
  );
}
