import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchProfileById } from "../lib/api";
import { mockProfileById } from "../lib/mockData";
import type { Profile } from "../lib/types";

export default function ProfileDetailPage() {
  const { profileId } = useParams<{ profileId: string }>();
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    if (!profileId) {
      setProfile(null);
      return;
    }
    const resolvedProfileId = profileId;

    let mounted = true;

    async function loadProfile() {
      try {
        const data = await fetchProfileById(resolvedProfileId);
        if (mounted) {
          setProfile(data || null);
        }
      } catch {
        if (mounted) {
          setProfile(mockProfileById(resolvedProfileId));
        }
      }
    }

    void loadProfile();

    return () => {
      mounted = false;
    };
  }, [profileId]);

  if (!profile) {
    return (
      <div>
        <h1>Profile Not Found</h1>
        <Link to="/profiles">Back to profiles</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{profile.name}</h1>
      <p className="muted">Profile detail view</p>
      <div className="detail-card">
        <p>
          <strong>Email:</strong> {profile.email}
        </p>
        <p>
          <strong>Team:</strong> {profile.team}
        </p>
        <p>
          <strong>Status:</strong> {profile.status}
        </p>
        <p>
          <strong>Bio:</strong> {profile.bio}
        </p>
      </div>
      <Link to="/profiles">Back to profiles</Link>
    </div>
  );
}
