// NO "use client" here
import { buildMetadata } from "@/lib/metadata";
import AboutPage         from "./AboutPage";

export const metadata = buildMetadata({
  title:       "About",
  description: "BinByte Engineering is a software product studio building SaaS platforms and digital growth solutions for African businesses.",
  path:        "/about",
  keywords:    ["BinByte Engineering Nairobi", "software studio Kenya", "African tech company"],
});

export default function Page() {
  return <AboutPage />;
}