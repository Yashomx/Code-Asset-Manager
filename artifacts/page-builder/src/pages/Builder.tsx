import React, { useEffect } from 'react';
import { LeftPanel } from '../components/LeftPanel';
import { Canvas } from '../components/Canvas';
import { RightPanel } from '../components/RightPanel';
import { Toolbar } from '../components/Toolbar';
import { useBuilderStore } from '../store/useBuilderStore';
import { applyGlobalTokens } from '../lib/globalStyles';
import { useAutosave } from '../hooks/useAutosave';

export default function BuilderPage() {
  const globalTokens = useBuilderStore(s => s.globalTokens);

  // Sync design tokens to css variables
  useEffect(() => {
    applyGlobalTokens(globalTokens);
  }, [globalTokens]);

  // Activate autosave
  useAutosave();

  return (
    <div className="h-screen w-full flex flex-col overflow-hidden bg-background text-foreground dark">
      <Toolbar />
      <div className="flex-1 flex overflow-hidden">
        <LeftPanel />
        <Canvas />
        <RightPanel />
      </div>
    </div>
  );
}
