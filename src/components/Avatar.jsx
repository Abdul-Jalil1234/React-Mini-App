const initials = (name) =>
  name
    .replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

export default function Avatar({ name, id, size = 'md' }) {
  return (
    <span className={`avatar avatar--${size} accent-${id % 5}`} aria-hidden="true">
      {initials(name)}
    </span>
  );
}
