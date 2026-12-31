import { Link } from 'react-router-dom';
import Avatar from './Avatar';

export default function UserCard({ user, search }) {
  return (
    <li>
      {/* The whole card is one link, so it works with keyboard and new-tab clicks. */}
      <Link to={`/users/${user.id}`} state={{ search }} className={`card card--link accent-${user.id % 5}`}>
        <Avatar name={user.name} id={user.id} />
        <span className="card__body">
          <span className="card__title">{user.name}</span>
          <span className="card__text">{user.email}</span>
          <span className="card__text">{user.company?.name}</span>
        </span>
      </Link>
    </li>
  );
}
