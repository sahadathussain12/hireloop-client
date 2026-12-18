import CompanyProfile from "./CompanyProfile";

export const instant = false;

export default function Page({ params }) {
  return <CompanyProfile params={params} />;
}
