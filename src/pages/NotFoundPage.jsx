import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="container status">
      <h1>Page not found</h1>
      <Link to="/">Go to the main page</Link>
    </main>
  );
}
