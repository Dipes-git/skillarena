import { Link, Navigate, Outlet, useLocation } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";

export default function AdminRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p className="p-10 text-center text-sm text-slate-600">Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (user.role !== "admin") {
    return (
      <section className="bg-slate-50 py-16">
        <Container className="max-w-lg">
          <Card className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600">
              <ShieldAlert size={22} />
            </div>
            <h1 className="mt-4 text-xl font-bold text-slate-900">
              Access Denied (Admin Only)
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Your account role is <span className="font-semibold uppercase">{user.role}</span>.
              Role-Based Access Control (RBAC) restricts challenge and category management to
              administrators.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Button as={Link} to="/dashboard">
                Back to Dashboard
              </Button>
              <Button as={Link} to="/challenges" variant="outline">
                Browse Challenges
              </Button>
            </div>
          </Card>
        </Container>
      </section>
    );
  }

  return <Outlet />;
}
