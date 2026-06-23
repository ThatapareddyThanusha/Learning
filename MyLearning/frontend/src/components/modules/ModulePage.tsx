'use client';
// Upgrid — Module Page Template: Tabs (Concepts, Projects, Code, Playground, Resources, Roadmap)
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { BookOpen, FolderKanban, Code2, FlaskConical, ExternalLink, Map } from 'lucide-react';

export type ModuleTab = 'concepts' | 'projects' | 'code' | 'playground' | 'resources' | 'roadmap';

const TABS = [
  { id: 'concepts', label: 'Concepts', icon: BookOpen },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'code', label: 'Code', icon: Code2 },
  { id: 'playground', label: 'Playground', icon: FlaskConical },
  { id: 'resources', label: 'Resources', icon: ExternalLink },
  { id: 'roadmap', label: 'Roadmap', icon: Map },
] as const;

interface ModuleTabsProps {
  activeTab: ModuleTab;
  onTabChange: (tab: ModuleTab) => void;
}

export function ModuleTabs({ activeTab, onTabChange }: ModuleTabsProps) {
  return (
    <div className="flex items-center gap-1 border-b border-border mb-6 overflow-x-auto pb-0">
      {TABS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          id={`module-tab-${id}`}
          onClick={() => onTabChange(id as ModuleTab)}
          className={cn(
            'flex items-center gap-1.5 px-4 py-3 text-sm font-medium transition-all whitespace-nowrap border-b-2 -mb-px',
            activeTab === id
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
          )}
        >
          <Icon size={15} />
          {label}
        </button>
      ))}
    </div>
  );
}

interface ModulePageProps {
  header: React.ReactNode;
  tabs?: {
    concepts?: React.ReactNode;
    projects?: React.ReactNode;
    code?: React.ReactNode;
    playground?: React.ReactNode;
    resources?: React.ReactNode;
    roadmap?: React.ReactNode;
  };
}

export function ModulePage({ header, tabs = {} }: ModulePageProps) {
  const [activeTab, setActiveTab] = useState<ModuleTab>('concepts');

  return (
    <div className="page-container">
      {header}
      <ModuleTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          {tabs[activeTab] ?? <ComingSoonPanel tab={activeTab} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ComingSoonPanel({ tab }: { tab: ModuleTab }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center text-2xl mb-4">
        🚧
      </div>
      <h3 className="text-lg font-semibold mb-2 capitalize">{tab} Coming Soon</h3>
      <p className="text-muted-foreground text-sm max-w-md">
        This section will be built out as you progress through this module.
        Start with Concepts and work your way through!
      </p>
    </div>
  );
}
