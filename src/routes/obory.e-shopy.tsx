import { createFileRoute } from "@tanstack/react-router";
import IndustryPage, { industryHead } from "@/components/industry/IndustryPage";
import { industries } from "@/data/industries";

const ind = industries.eshopy;

export const Route = createFileRoute("/obory/e-shopy")({
  head: () => industryHead(ind),
  component: () => <IndustryPage ind={ind} />,
});
