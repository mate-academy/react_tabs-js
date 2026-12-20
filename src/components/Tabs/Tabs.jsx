import cn from 'classnames';

export const Tabs = ({ activeTabId, onTabSelected, tabs }) => {
  const selectedTab = tabs.find(tab => tab.id === activeTabId) || tabs[0];

  return (
    <div data-cy="TabsComponent">
      <div className="tabs is-boxed">
        <ul>
          {tabs.map(currentTab => (
            <li
              key={currentTab?.id}
              className={cn(selectedTab.id === currentTab.id && 'is-active')}
              data-cy="Tab"
            >
              <a
                href={`#${currentTab.id.toLowerCase()}`}
                data-cy="TabLink"
                onClick={() => {
                  if (currentTab?.id !== activeTabId) {
                    onTabSelected(`${currentTab?.id}`);
                  }
                }}
              >
                {currentTab.title}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="block" data-cy="TabContent">
        {selectedTab.content}
      </div>
    </div>
  );
};
