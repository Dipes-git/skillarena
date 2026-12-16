import { Link, Navigate, Outlet, useLocation } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";

export default function AdminRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p className="p-10 text-center text-sm text-muted">Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (user.role !== "admin") {
    return (
      <section className="bg-page py-16">
        <Container className="max-w-lg">
          <div className="rounded-[10px] border border-line border-l-4 border-l-red-700 bg-surface p-8">
            <p className="tabular-mono text-xs font-semibold text-red-700">403 Forbidden</p>
            <h1 className="mt-2 text-xl font-bold text-ink">Admin access required</h1>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Your account role is <span className="font-semibold text-ink">{user.role}</span>.
              Challenge and category management is restricted to administrator accounts.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button as={Link} to="/dashboard">
                Back to Dashboard
              </Button>
              <Button as={Link} to="/challenges" variant="outline">
                Browse Challenges
              </Button>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return <Outlet />;
}
