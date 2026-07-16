import { AdmissionDetailPage } from "@/features/admissions/detail-page";

export default function AdmissionDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <AdmissionDetailPage params={params} />;
}
