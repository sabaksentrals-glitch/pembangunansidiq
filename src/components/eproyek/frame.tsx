import { useEffect } from "react";
import { Outlet, useRouter, useRouterState } from "@tanstack/react-router";
import { rehydrateEproyek, useEproyek } from "@/lib/eproyek/store";
import { Shell } from "./shell";

export function Frame() {
  const hydrated = useEproyek((s) => s.hydrated);
  const session = useEproyek((s) => s.sessionUserId);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const router = useRouter();

  useEffect(() => {
    let on = true;
    void Promise.resolve(rehydrateEproyek()).finally(() => {
      if (on) useEproyek.setState({ hydrated: true });
    });
    return () => {
      on = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const p = decodeURIComponent(path);
    if (!session && p !== "/login") void router.history.push("/login");
    else if (session && (p === "/login" || p === "/")) void router.history.push("/dashboard");
  }, [hydrated, session, path, router]);

  if (!hydrated) {
    return (
      <div className="boot">
        <div className="boot-logo">eProyek</div>
      </div>
    );
  }
  const p = decodeURIComponent(path);
  if (p === "/login") return <Outlet />;
  if (!session) {
    return (
      <div className="boot">
        <div className="boot-logo">eProyek</div>
      </div>
    );
  }
  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}
