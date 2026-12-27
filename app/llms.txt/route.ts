import { publicSocials, published, repos } from "@/lib/db";
import { publicPages, SITE_NAME, siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";
const plain = (value: string) => value.replace(/[\r\n\[\]]/g, " ").trim();

export async function GET() {
  const [projects, profiles, socials] = await Promise.all([
    published(repos.projects),
    published(repos.profile),
    publicSocials(),
  ]);
  const profile = profiles[0];
  const content = [
    `# ${SITE_NAME}`,
    "",
    `> ${plain(profile?.bio || publicPages.home.description)}`,
    "",
    "This is Darshan Satbhai’s personal portfolio. Explore his Flutter apps, React web projects, VS Code extensions, and desktop utilities.",
    "",
    "## Public pages",
    ...Object.values(publicPages).map(
      (page) => `- [${page.label}](${siteUrl(page.path)}): ${page.description}`,
    ),
    "",
    "## Projects",
    ...projects.map(
      (project) =>
        `- [${plain(project.title)}](${siteUrl(`/projects/${project.slug}`)}): ${plain(project.description)}`,
    ),
    "",
    "## Official profiles and community",
    ...socials.map((social) => `- [${plain(social.label)}](${social.href})`),
    "- [GitHub](https://github.com/darshansatbhai): Official GitHub profile.",
    "",
  ].join("\n");
  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store",
    },
  });
}
