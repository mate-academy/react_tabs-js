export const Tabs = ({ tabs, activeTab, onTabSelected }) => {
  return (
    <ul>
      {tabs.map(tab => (
        <li
          className={activeTab === tab.id && 'is-active'}
          data-cy="Tab"
          key={tab.id}
        >
          <a
            href={`#${tab.id}`}
            data-cy="TabLink"
            onClick={() => onTabSelected(tab.id)}
          >
            {tab.title}
          </a>
        </li>
      ))}
    </ul>
  );
};
