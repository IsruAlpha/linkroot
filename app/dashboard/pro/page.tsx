import { FeatureSection } from "@/components/feature-section";
import { PricingSection } from "@/components/pricing-section";

export default function DashboardProPage() {
	return (
		<div className="mx-auto w-full max-w-5xl">
			<div className="pt-8 md:pt-12">
				<FeatureSection />
			</div>
			<div className="pb-20">
				<PricingSection />
			</div>
		</div>
	);
}
