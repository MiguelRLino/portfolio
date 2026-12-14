export const StatusBar = ({ items }: { items: string[] }) => (
  <div className="xp-status-bar">
    {items.map((item) => (
      <span key={item}>{item}</span>
    ))}
  </div>
);
