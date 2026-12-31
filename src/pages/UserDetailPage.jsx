import { useCallback } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import Avatar from '../components/Avatar';
import ErrorMessage from '../components/ErrorMessage';
import Loader from '../components/Loader';
import useFetch from '../hooks/useFetch';
import { getUser, getUserPosts } from '../services/api';

function UserProfile({ user }) {
  const { address, company } = user;

  return (
    <>
      <div className={`profile accent-${user.id % 5}`}>
        <Avatar name={user.name} id={user.id} size="lg" />
        <div>
          <h1>{user.name}</h1>
          <p className="muted">@{user.username}</p>
        </div>
      </div>

      <div className="grid">
        <section className="card card--section">
          <h2>Contact</h2>
          <dl>
            <dt>Email</dt>
            <dd><a href={`mailto:${user.email}`}>{user.email}</a></dd>
            <dt>Phone</dt>
            <dd>{user.phone}</dd>
            <dt>Website</dt>
            <dd>
              <a href={`https://${user.website}`} target="_blank" rel="noreferrer">
                {user.website}
              </a>
            </dd>
          </dl>
        </section>

        <section className="card card--section">
          <h2>Company</h2>
          <dl>
            <dt>Name</dt>
            <dd>{company?.name}</dd>
            <dt>Tagline</dt>
            <dd>{company?.catchPhrase}</dd>
          </dl>
        </section>

        <section className="card card--section">
          <h2>Address</h2>
          <address>
            {address?.suite}, {address?.street}
            <br />
            {address?.city} {address?.zipcode}
          </address>
        </section>
      </div>
    </>
  );
}

// Posts load separately, so a failure here never hides the profile.
function UserPosts({ userId }) {
  const request = useCallback((signal) => getUserPosts(userId, signal), [userId]);
  const { data: posts, error, loading, retry } = useFetch(request);

  return (
    <section>
      <h2 className="page-title">Recent posts</h2>
      {loading && <Loader label="Loading posts…" />}
      {error && <ErrorMessage message={error.message} onRetry={retry} />}
      {posts?.length === 0 && <p className="count">No posts yet.</p>}
      {posts?.slice(0, 3).map((post) => (
        <article key={post.id} className="card card--section post">
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </article>
      ))}
    </section>
  );
}

export default function UserDetailPage() {
  const { userId } = useParams();
  const location = useLocation();
  const request = useCallback((signal) => getUser(userId, signal), [userId]);
  const { data: user, error, loading, retry } = useFetch(request);

  const notFound = error?.status === 404;

  return (
    <>
      <Link to={`/${location.state?.search ?? ''}`} className="back-link">
        ← Back to list
      </Link>

      {loading && <Loader label="Loading profile…" />}
      {error && (
        <ErrorMessage
          message={notFound ? 'We could not find that person.' : error.message}
          onRetry={notFound ? undefined : retry}
        />
      )}
      {user && (
        <>
          <UserProfile user={user} />
          <UserPosts userId={userId} />
        </>
      )}
    </>
  );
}
