import JobDetails from "./JobDetails";

export const instant = false;

export default function Page({ params }) {
  return <JobDetails params={params} />;
}
