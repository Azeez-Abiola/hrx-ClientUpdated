import { PageTitle } from "@/components/ui/page-title"
import { Avatar } from "@/components/ui/avatar";
import { DownloadCsvButton } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { Flex, HStack, Box } from "@chakra-ui/react";
import { InlineProgress } from "@/components/ui/inline-progress";
import { AppraisalBadge, CardVariant } from "@/components/common/cards/appraisal-badge";
import gradientBg from "@/assets/bgs/gradient-bg.png";

const Appraisal = () => {
  return (
    <>
      <PageBreadcrumb
        py={4}
        items={[
          { label: 'Performance', href: '/user/performance/department' },
          { label: 'Appraisal', isCurrent: true },
        ]}
      />
      <Flex justify='space-between'>
        <HStack>
          <Avatar src="/images/admin.png" size='xl' />
          <PageTitle title="Tamara Bode" subText="Product Designer" />
        </HStack>
        <DownloadCsvButton onClick={() => { }} />
      </Flex>

      <Divider />

      <Box bgImage={`url(${gradientBg})`} className="h-[107px] p-4 rounded-[8px] flex items-center justify-between">
        <PageTitle title='Overall Performance' titleColor="white" fontSize='23px' />
        <HStack gap={3}>
          {appraisalData.map((app, i) => (
            <AppraisalBadge key={i} variant={app.variant} number={app.number} badgeLabel={app.label} />
          ))}
          <InlineProgress w='214px' value={70} rangeProps={{ bg: "#00732A" }} showPercent />

        </HStack>
      </Box>
    </>
  )
}

type AppraisalItem = { variant: CardVariant; number: number; label: string };

const appraisalData = [
  { variant: 'total', number: 5, label: 'Total' },
  { variant: 'opened', number: 3, label: 'Opened' },
  { variant: 'closed', number: 2, label: 'Closed' },
  { variant: 'breached', number: 1, label: 'SLA Breach' },
] satisfies ReadonlyArray<AppraisalItem>

export default Appraisal;