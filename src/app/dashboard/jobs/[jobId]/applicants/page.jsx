import Applicants from "./Applicants";

export const instant = false;

export default function Page({ params }) {
  return <Applicants params={params} />;
}
