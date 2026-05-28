/**
 * Local UI preview only: never active in production builds.
 * Set NEXT_PUBLIC_ADMIN_LOCAL_DEMO=1 in .env.local while running `next dev`.
 */
export function isAdminLocalDemo(): boolean {
  return (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_ADMIN_LOCAL_DEMO === "1"
  );
}
