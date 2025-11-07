import { useUserStore } from "../store/userStore";

export default function NameInput() {
  const username = useUserStore((s) => s.username);
  const setUsername = useUserStore((s) => s.setUsername);

  return (
    <div>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter your name"
      />
    </div>
  );
}
