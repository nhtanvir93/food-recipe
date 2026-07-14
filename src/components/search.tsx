import { useRef, useState, type ChangeEvent } from "react";

interface Props {
  initValue?: string;
  onSearch: (searchKey: string) => void;
}

const Search = ({ initValue = "", onSearch }: Props) => {
  const timeoutRef = useRef<number | null>(null);
  const [searchKey, setSearchKey] = useState(initValue);

  const handleChange = (newSearchKey: string) => {
    setSearchKey(newSearchKey);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      onSearch(newSearchKey);
    }, 300);
  };

  return (
    <div>
      <input
        type="text"
        className="search"
        placeholder="Search Recipe..."
        value={searchKey}
        onChange={(event: ChangeEvent<HTMLInputElement>) =>
          handleChange(event.target.value)
        }
      />
    </div>
  );
};

export default Search;
