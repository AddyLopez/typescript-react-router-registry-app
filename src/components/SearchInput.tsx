import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { VscSearch } from "react-icons/vsc"; // magnifying class React icon

function SearchInput() {
  const [term, setTerm] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    navigate(`/search?term=${term}`); // programmatically navigate the user based on input
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="relative">
        <div className="absolute inset-y-0 flex items-center pl-3">
          <VscSearch className="h-5 w-5 text-gray-500" />
        </div>
        <input
          value={term}
          className="pl-10 py-2 w-full bg-gray-100 rounded shadow-none"
          onChange={(event) => setTerm(event.target.value)}
          placeholder="Search packages"
        />
      </div>
    </form>
  );
}

export default SearchInput;
