'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

interface Tab {
  id: string;
  label: string;
}

interface TabMenuProps {
  tabs: Tab[];
  defaultTab?: string;
  paramName?: string;
  children: (activeTab: string, setTab: (id: string) => void) => React.ReactNode;
}

export default function TabMenu({ tabs, defaultTab, paramName = 'tab', children }: TabMenuProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const paramTab = searchParams.get(paramName);
  const initial = paramTab && tabs.find((t) => t.id === paramTab) ? paramTab : (defaultTab ?? tabs[0].id);
  const [active, setActive] = useState(initial);

  useEffect(() => {
    if (paramTab && tabs.find((t) => t.id === paramTab)) {
      setActive(paramTab);
    }
  }, [paramTab, tabs]);

  const handleTab = (id: string) => {
    setActive(id);
    const params = new URLSearchParams(searchParams.toString());
    params.set(paramName, id);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="sub-tabs">
        {tabs.map((tab) => (
          <a
            key={tab.id}
            onClick={() => handleTab(tab.id)}
            className={active === tab.id ? 'active' : ''}
          >
            {tab.label}
          </a>
        ))}
      </div>
      {children(active, handleTab)}
    </>
  );
}
