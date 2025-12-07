import css from '@/app/notes/filter/@sidebar/NotesSidebar.module.css';
import Link from 'next/link';

const NotesSidebar = async () => {
  //   const categories = await getCategories();
  const tags = ['Work', 'Personal', 'Meeting', 'Shopping', 'Todo'];

  return (
    <ul className={css.menuList}>
      <li
        key={crypto.randomUUID()}
        className={css.menuItem}>
        <Link
          href={`/notes/filter/all`}
          className={css.menuLink}>
          All notes
        </Link>
      </li>
      {tags.map((tag) => {
        return (
          <li
            key={crypto.randomUUID()}
            className={css.menuItem}>
            <Link
              href={`/notes/filter/${tag}`}
              className={css.menuLink}>
              {tag}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default NotesSidebar;
