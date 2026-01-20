import { useState } from 'react';
import LandingPage from './LandingPage';
import StoryPage from './StoryPage';
import ChatWorkspace from './ChatWorkspace';

export default function JourneyProvider() {
  const [stage, setStage] = useState('landing'); 

  return (
    <div className="relative h-full w-full overflow-hidden">
      {stage === 'landing' && (
        <LandingPage onNext={() => setStage('story')} />
      )}
      {stage === 'story' && (
        <StoryPage onStartChat={() => setStage('chat')} />
      )}
      {stage === 'chat' && (
        <ChatWorkspace onExit={() => setStage('landing')} />
      )}
    </div>
  );
}