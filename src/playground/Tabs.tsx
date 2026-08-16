import { useRef, useState } from "react";

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
}

export default function Tabs({ tabs }: TabsProps) {
  const [activeTab, setActiveTab] = useState(0);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let newIndex = index;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      newIndex = (index + 1) % tabs.length;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      newIndex = (index - 1 + tabs.length) % tabs.length;
    }

    if (event.key === "Home") {
      event.preventDefault();
      newIndex = 0;
    }

    if (event.key === "End") {
      event.preventDefault();
      newIndex = tabs.length - 1;
    }

    if (newIndex !== index) {
      setActiveTab(newIndex);
      tabRefs.current[newIndex]?.focus();
    }
  };

  if (tabs.length === 0) {
    return null;
  }

  const currentTab = tabs[activeTab];

  return (
    <div className="tabs">
      <div
        className="tab-list"
        role="tablist"
        aria-label="Example tabs"
      >
        {tabs.map((tab, index) => {
          const isSelected = index === activeTab;

          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`${tab.id}-tab`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${tab.id}-panel`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveTab(index)}
              onKeyDown={(event) =>
                handleKeyDown(event, index)
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        id={`${currentTab.id}-panel`}
        role="tabpanel"
        aria-labelledby={`${currentTab.id}-tab`}
        tabIndex={0}
        className="tab-panel"
      >
        {currentTab.content}
      </div>
    </div>
  );
}