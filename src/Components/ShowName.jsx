import { useUserStore } from "../store/userStore";

export default function ShowName() {
  const username = useUserStore((s) => s.username);

  return <h2>Hello {username || "Guest"}!</h2>;
}
