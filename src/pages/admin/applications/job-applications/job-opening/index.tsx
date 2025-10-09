import { useState } from 'react';
import { Breadcrumb, Tabs } from '@chakra-ui/react';
import { PageTitle } from '@/components/common/page-title';
import { GradientTab } from '@/components/common/gradient-tab';
import { AnimatedTabContent } from '@/components/common/animated-tab-content';
import AllApplicantsTable from './all-applicants';
import { JobDetails } from './job-details';
import { BsHouse } from 'react-icons/bs';
import { PageBreadcrumb } from '@/components/ui/page-breadcrumb';

const JobOpening = () => {
  const [activeTab, setActiveTab] = useState('job-details');
  return (
    <Tabs.Root
      value={activeTab}
      onValueChange={(activeTab) => setActiveTab(activeTab.value)}
      lazyMount
      unmountOnExit
      variant='line'
    >

      <PageBreadcrumb my={4} items={[
        { label: 'Job Applications', to: '/admin/applications/job-applications' },
        { label: 'Maintainance Supervisor (Electrical)', isCurrent: true }
      ]} />
      <PageTitle title='Maintainance Supervisor' />
      <Tabs.List
        className='flex justify-between p-2 mt-4'
        rounded={'4px'}
        border={'1px solid #EAECF0'}
        bg='white'
        w='90vw'
      >
        <GradientTab variant='secondary' value='job-details' activeTab={activeTab}>
          Job Details
        </GradientTab>
        <GradientTab variant='secondary' value='all-applicants' activeTab={activeTab}>
          All Applicants
        </GradientTab>
        <GradientTab variant='secondary' value='invited-applicants' activeTab={activeTab}>
          Invited Applicants
        </GradientTab>
        <GradientTab variant='secondary' value='second-stage-applicants' activeTab={activeTab}>
          Second Stage Applicants
        </GradientTab>
        <GradientTab variant='secondary' value='third-stage-applicants' activeTab={activeTab}>
          Third Stage Applicants
        </GradientTab>
        <GradientTab variant='secondary' value='selected-applicants' activeTab={activeTab}>
          Selected Applicants
        </GradientTab>
        <GradientTab variant='secondary' value='keep-view' activeTab={activeTab}>
          Keep in View
        </GradientTab>
      </Tabs.List>

      <AnimatedTabContent value='job-details'>
        <JobDetails />
      </AnimatedTabContent>

      <AnimatedTabContent value='all-applicants'>
        <AllApplicantsTable selectedStatus='all' />
      </AnimatedTabContent>

      <AnimatedTabContent value='invited-applicants'>
        <AllApplicantsTable selectedStatus='Invited' />
      </AnimatedTabContent>
      <AnimatedTabContent value='second-stage-applicants'>
        <PageTitle title='Second Stage Applicants' />
      </AnimatedTabContent>
      <AnimatedTabContent value='third-stage-applicants'>
        <PageTitle title='Third Stage Applicants' />
      </AnimatedTabContent>
      <AnimatedTabContent value='selected-applicants'>
        <AllApplicantsTable selectedStatus='Selected' />
      </AnimatedTabContent>
      <AnimatedTabContent value='keep-view'>
        <PageTitle title='Keep in View' />
      </AnimatedTabContent>
    </Tabs.Root>
  );
};

export default JobOpening;
