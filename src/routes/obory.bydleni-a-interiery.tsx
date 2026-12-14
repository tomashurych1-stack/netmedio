import { createFileRoute } from "@tanstack/react-router";
import IndustryPage, { industryHead } from "@/components/industry/IndustryPage";
import { industries } from "@/data/industries";

const ind = industries.bydleni;

export const Route = createFileRoute("/obory/bydleni-a-interiery")({
  head: () => industryHead(ind),
  component: () => <IndustryPage ind={ind} />,
});
