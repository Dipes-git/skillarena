import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-page py-24">
      <Container className="max-w-lg text-center">
        <p className="tabular-mono text-5xl font-bold text-accent">404</p>
        <h1 className="mt-4 text-2xl font-bold text-ink">Page not found</h1>
        <p className="mt-2 text-sm text-muted">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-8 flex justify-center">
          <Button as={Link} to="/">
            Back to home
          </Button>
        </div>
      </Container>
    </section>
  );
}
