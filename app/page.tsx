import { PortfolioShell } from "@/components/portfolio-shell";
import { getContributionCalendar } from "@/lib/github-contributions";
import { profile } from "@/lib/data";

/** Rebuild the page (and refresh the GitHub graph) at most once a day. */
export const revalidate = 86400;

const githubUsername = new URL(profile.github).pathname.split("/").filter(Boolean)[0];

export default async function Home() {
  const contributions = await getContributionCalendar(githubUsername);
  return <PortfolioShell contributions={contributions} />;
}
