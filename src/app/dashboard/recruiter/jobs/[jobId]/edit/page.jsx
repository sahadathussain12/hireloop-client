import EditJobForm from "./EditJobForm";

export const instant = false;

export default function Page({ params }) {
  return <EditJobForm params={params} />;
}
