import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { searchProfiles } from "../lib/api";
import { mockSearch } from "../lib/mockData";
import type { Profile } from "../lib/types";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    try {
      const data = await searchProfiles(query.trim());
      setResults(Array.isArray(data) ? data : []);
    } catch {
      setResults(mockSearch(query.trim()));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>Search</h1>
      <p className="muted">Find profiles by name, email, or team.</p>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          placeholder="Search profiles..."
          onChange={(event) => setQuery(event.target.value)}
        />
        <button className="btn btn-primary" type="submit" disabled={!query.trim() || loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      <ul className="search-results">
        {results.map((profile) => (
          <li key={profile.id}>
            <Link to={`/profiles/${profile.id}`}>
              {profile.name} ({profile.team})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
