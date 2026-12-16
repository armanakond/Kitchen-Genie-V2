import { SideNav } from "@/components/AppNav";
import { getGalleyZones } from "@/lib/kitchen";

export default async function SideNavData() {
  const z = await getGalleyZones();
  return <SideNav counts={{ spices: z.spices, tools: z.tools, pans: z.pans }} />;
}