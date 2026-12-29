import React, { useState } from 'react';
import { ModuleId } from './shared/data/terminology';
import { AccessibilityProvider } from './shared/context/AccessibilityContext';
import { FeedbackProvider, useFeedback } from './shared/context/FeedbackContext';
import { HelpProvider, useHelp } from './shared/context/HelpContext';
import { AppShell } from './shared/components/AppShell';
import { useGlobalShortcuts } from './shared/hooks/useGlobalShortcuts';
import { ClassroomWorkbench } from './modules/classroom/ClassroomWorkbench';
import { CourseWorkbench } from './modules/courses/CourseWorkbench';
import { EquipmentWorkbench } from './modules/equipment/EquipmentWorkbench';
import { TranscriptWorkbench } from './modules/transcript/TranscriptWorkbench';

const WorkbenchRouter: React.FC<{
  activeModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
}> = ({ activeModule, onSelectModule }) => {
  const { toggleHelp } = useHelp();
  const { triggerActiveUndo } = useFeedback();

  useGlobalShortcuts({
    onToggleHelp: toggleHelp,
    onTriggerUndo: triggerActiveUndo,
    onNavigateModule: onSelectModule,
  });

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'classroom':
        return <ClassroomWorkbench />;
      case 'courses':
        return <CourseWorkbench />;
      case 'equipment':
        return <EquipmentWorkbench />;
      case 'transcript':
        return <TranscriptWorkbench />;
    }
  };

  return (
    <AppShell activeModule={activeModule} onSelectModule={onSelectModule}>
      {renderActiveModule()}
    </AppShell>
  );
};

export const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleId>('classroom');

  return (
    <AccessibilityProvider>
      <FeedbackProvider>
        <HelpProvider activeModule={activeModule} onNavigateModule={setActiveModule}>
          <WorkbenchRouter
            activeModule={activeModule}
            onSelectModule={setActiveModule}
          />
        </HelpProvider>
      </FeedbackProvider>
    </AccessibilityProvider>
  );
};

export default App;
