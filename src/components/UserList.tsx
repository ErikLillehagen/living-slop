import styles from './UserList.module.css';

interface UserListProps {
  dakBoyz: string[];
  ownNick: string;
}

export function UserList({ dakBoyz, ownNick }: UserListProps) {
  const otherBoyz = [...dakBoyz]
    .filter((b) => b !== ownNick)
    .sort((a, b) => a.localeCompare(b));

  const sortedBoyz = ownNick ? [ownNick, ...otherBoyz] : otherBoyz;

  return (
    <div className={styles.sidebarSlab}>
      <div className={styles.headerChunk}>BOYZ ({sortedBoyz.length})</div>
      <ul className={styles.orkList}>
        {sortedBoyz.map((ork) => (
          <li
            key={ork}
            className={`${styles.orkEntry} ${ork === ownNick ? styles.topOrk : ''}`}
            title={ork}
          >
            {ork}
          </li>
        ))}
      </ul>
    </div>
  );
}
