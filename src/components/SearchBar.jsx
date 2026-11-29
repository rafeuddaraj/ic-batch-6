import { Input } from "../ui";

export default function SearchBar({ searchText, onSearchChange, ref }) {
  return (
    <Input
      ref={ref}
      value={searchText}
      onChange={(e) => onSearchChange(e.target.value)}
      placeholder="কাজ খুঁজুন"
    />
  );
}
