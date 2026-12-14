import { createFileRoute } from "@tanstack/react-router";
import IndustryPage, { industryHead } from "@/components/industry/IndustryPage";
import { industries } from "@/data/industries";

const ind = industries.autoskoly;

export const Route = createFileRoute("/obory/autoskoly")({
  head: () => industryHead(ind),
  component: () => <IndustryPage ind={ind} />,
});
