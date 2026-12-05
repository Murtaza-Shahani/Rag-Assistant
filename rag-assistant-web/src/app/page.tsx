// src/app/page.tsx
// Overview page: only arranges the dashboard components and passes them data.
import { PageContainer } from "@/components/layout/PageContainer";
import { WelcomeBanner } from "@/components/dashboard/WelcomeBanner";
import { StatsOverview } from "@/components/dashboard/StatsOverview";
import { MOCK_STATS, MOCK_USER } from "@/lib/mock-data";

export default function OverviewPage() {
  return (
    <PageContainer>
      <WelcomeBanner name={MOCK_USER.name} />
      <StatsOverview stats={MOCK_STATS} />
      {/* Next: QuickActions + RecentDocumentsTable */}
    </PageContainer>
  );
}
