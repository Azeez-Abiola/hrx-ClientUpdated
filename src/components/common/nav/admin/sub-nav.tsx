import { useLocation, useNavigate } from 'react-router-dom';
import { Tabs } from '@chakra-ui/react';
import { GradientTab } from '../../gradient-tab';

export const AtsNav = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const getActiveTab = () => {
    if (
      pathname.includes('/admin/applications/jobs') ||
      pathname.includes('/admin/applications/new')
    )
      return 'jobs';
    if (pathname.includes('/admin/applications/interviews')) return 'interviews';
    if (pathname.includes('/admin/applications/case-study')) return 'case-study';
    if (pathname.includes('/admin/applications/settings')) return 'settings';
    if (pathname.includes('/admin/applications/assessments')) return 'assessments';
    if (pathname.includes('/admin/applications/documents')) return 'documents';
    return 'dashboard';
  };

  const activeTab = getActiveTab();

  return (
    <Tabs.Root value={activeTab} lazyMount unmountOnExit variant='line'>
      <Tabs.List className='flex justify-center p-4' bg='white' w='100vw'>
        <GradientTab
          value='dashboard'
          variant='primary'
          activeTab={activeTab}
          onClick={() => navigate('/admin/applications')}
        >
          Dashboard
        </GradientTab>
        <GradientTab
          value='jobs'
          variant='primary'
          activeTab={activeTab}
          onClick={() => navigate('/admin/applications/jobs')}
        >
          Job Applications
        </GradientTab>
        <GradientTab
          value='interviews'
          variant='primary'
          activeTab={activeTab}
          onClick={() => navigate('/admin/applications/interviews')}
        >
          Interviews
        </GradientTab>
        <GradientTab
          value='case-study'
          variant='primary'
          activeTab={activeTab}
          onClick={() => navigate('/admin/applications/case-study')}
        >
          Case Study
        </GradientTab>
        <GradientTab
          value='settings'
          variant='primary'
          activeTab={activeTab}
          onClick={() => navigate('/admin/applications/settings')}
        >
          Settings
        </GradientTab>
        <GradientTab
          value='assessments'
          variant='primary'
          activeTab={activeTab}
          onClick={() => navigate('/admin/applications/assessments')}
        >
          Assessments
        </GradientTab>
        <GradientTab
          value='documents'
          variant='primary'
          activeTab={activeTab}
          onClick={() => navigate('/admin/applications/documents')}
        >
          Documents
        </GradientTab>
      </Tabs.List>
    </Tabs.Root>
  );
};
