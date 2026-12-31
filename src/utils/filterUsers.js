/** Case-insensitive match on name, username, email or company. */
export function filterUsers(users, query) {
  const term = query.trim().toLowerCase();
  if (!term) return users;

  return users.filter((user) =>
    [user.name, user.username, user.email, user.company?.name].some((field) =>
      field?.toLowerCase().includes(term),
    ),
  );
}
