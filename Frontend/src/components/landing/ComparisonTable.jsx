import Container from "../layout/Container";

const rows = [
  {
    criteria: "Accepted formats",
    others: "Code only",
    skillarena: "Code, written explanations, and visual outputs",
  },
  {
    criteria: "Feedback",
    others: "Pass/fail unit test",
    skillarena: "Peer discussion comments and structured voting",
  },
  {
    criteria: "Voting integrity",
    others: "None",
    skillarena: "No self-voting, duplicate blocks, admin moderation",
  },
  {
    criteria: "Role management",
    others: "Single tier",
    skillarena: "Student accounts + Admin CRUD and moderation",
  },
];

export default function ComparisonTable() {
  return (
    <section className="bg-page py-16">
      <Container>
        <h2 className="text-[28px] font-bold leading-[1.25] text-ink">
          Built for honest evaluation, not popularity contests
        </h2>

        <div className="mt-8 overflow-x-auto rounded-[10px] border border-line bg-surface">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-line bg-page text-ink">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">
                  Criteria
                </th>
                <th scope="col" className="px-6 py-4 font-semibold text-muted">
                  Algorithm Quiz Sites
                </th>
                <th scope="col" className="px-6 py-4 font-semibold text-ink">
                  SkillArena
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((row) => (
                <tr key={row.criteria}>
                  <th scope="row" className="px-6 py-4 font-medium text-ink">
                    {row.criteria}
                  </th>
                  <td className="px-6 py-4 text-muted">{row.others}</td>
                  <td className="px-6 py-4 font-medium text-ink">{row.skillarena}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
