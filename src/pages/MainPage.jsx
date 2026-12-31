import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import Loader from '../components/Loader';
import SearchBar from '../components/SearchBar';
import UserCard from '../components/UserCard';
import useFetch from '../hooks/useFetch';
import { getUsers } from '../services/api';
import { filterUsers } from '../utils/filterUsers';

export default function MainPage() {
  const { data: users, error, loading, retry } = useFetch(getUsers);
  // The search term lives in the URL, so it survives refresh and back navigation.
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';

  const visibleUsers = useMemo(() => filterUsers(users ?? [], query), [users, query]);

  const handleSearch = (value) => {
    setSearchParams(value ? { q: value } : {}, { replace: true });
  };

  const search = query ? `?${searchParams}` : '';

  return (
    <>
      <h1 className="page-title">People</h1>
      <SearchBar value={query} onChange={handleSearch} />

      {loading && <Loader label="Loading people…" />}
      {error && <ErrorMessage message={error.message} onRetry={retry} />}

      {users && (
        <>
          <p className="count" aria-live="polite">
            Showing {visibleUsers.length} of {users.length}
          </p>
          {visibleUsers.length === 0 ? (
            <p className="status">No one matches “{query}”.</p>
          ) : (
            <ul className="grid">
              {visibleUsers.map((user) => (
                <UserCard key={user.id} user={user} search={search} />
              ))}
            </ul>
          )}
        </>
      )}
    </>
  );
}
