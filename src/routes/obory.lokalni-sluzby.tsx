import { createFileRoute } from "@tanstack/react-router";
import IndustryPage, { industryHead } from "@/components/industry/IndustryPage";
import { industries } from "@/data/industries";

const ind = industries.lokalniSluzby;

export const Route = createFileRoute("/obory/lokalni-sluzby")({
  head: () => industryHead(ind),
  component: () => <IndustryPage ind={ind} />,
});
