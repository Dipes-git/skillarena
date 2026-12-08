import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function CallToAction() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="rounded-2xl bg-brand-600 px-6 py-12 text-center sm:px-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready for your first challenge?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-brand-100 sm:text-base">
            Create an account to submit your work, give peer feedback, and compete fairly on the leaderboard.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button as={Link} to="/register" variant="light">
              Create an account
            </Button>
            <Button
              as={Link}
              to="/terms"
              className="border border-brand-100 bg-transparent text-white hover:bg-brand-700"
            >
              Read Terms & Conditions
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
