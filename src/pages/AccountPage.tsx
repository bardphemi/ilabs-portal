import { useState } from "react";
import type { FormEvent } from "react";
import { updateAccount } from "../lib/api";
import { useSession } from "../lib/session";

export default function AccountPage() {
  const { user } = useSession();
  const [name, setName] = useState(user?.name || "");
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setStatus("");

    try {
      await updateAccount({ name });
      setStatus("Account updated.");
    } catch {
      setStatus("Could not save right now. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h1>Account</h1>
      <p className="muted">Manage your portal account details.</p>

      <form className="account-form" onSubmit={handleSave}>
        <label>
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} required />
        </label>

        <label>
          Email
          <input value={user?.email || ""} disabled />
        </label>

        <button className="btn btn-primary" type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save changes"}
        </button>

        {status ? <p>{status}</p> : null}
      </form>
    </div>
  );
}
