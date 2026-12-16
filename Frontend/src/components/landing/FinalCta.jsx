import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function FinalCta() {
  return (
    <section className="bg-page py-16">
      <Container>
        <div className="flex flex-col justify-between gap-6 rounded-[10px] border border-line bg-surface p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[28px] font-bold leading-[1.25] text-ink">
              Enter the next round.
            </h2>
            <p className="mt-2 text-base text-muted">
              Create your account in under a minute and submit your first entry.
            </p>
          </div>
          <Button as={Link} to="/register" className="px-6">
            Create your account
          </Button>
        </div>
      </Container>
    </section>
  );
}
