import { buildMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import MarketingHero from "@/components/services/marketing/MarketingHero";
import MarketingServices from "@/components/services/marketing/MarketingServices";
import MarketingDifferentiator from "@/components/services/marketing/MarketingDifferentiator";
import MarketingCTA from "@/components/services/marketing/MarketingCTA";

export const metadata = buildMetadata({
  title: "Digital Marketing & SEO Services for African Businesses",
  description:
    "SEO audits, Google Ads, Meta Ads, social media management, email marketing, and content strategy — built for East African markets by BinByte Engineering.",
  path: "/services/marketing-growth",
});

export default function MarketingGrowthPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: "Marketing, SEO & Growth",
              description:
                "Full-stack digital marketing for African businesses: SEO, paid ads, social, email, content, and analytics.",
              url: "https://binbyte.co.ke/services/marketing-growth",
            })
          ),
        }}
      />
      <MarketingHero />
      <MarketingServices />
      <MarketingDifferentiator />
      <MarketingCTA />
    </>
  );
}
