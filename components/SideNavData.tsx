import { SideNav } from "@/components/AppNav";
import { getGalleyZones } from "@/lib/kitchen";
import { getPlayer } from "@/lib/gamification";
import { MASTERY_COOKS } from "@/lib/mastery";

export default async function SideNavData() {
  const [z, player] = await Promise.all([getGalleyZones(), getPlayer()]);
  const skills = player.skills.map((s) => ({
    name: s.name,
    badge: s.mastered ? "Done" : `${Math.min(s.cooks, MASTERY_COOKS)}/${MASTERY_COOKS}`,
  }));
  return <SideNav counts={{ spices: z.spices, tools: z.tools, pans: z.pans, skills }} />;
}