import { useLocation, useNavigate } from 'react-router-dom';
import { Tabs } from '@chakra-ui/react';
import { GradientTab } from '../gradient-tab';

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

  const atsModules = [
    { label: 'Dashboard', value: 'dashboard', url: '/admin/applications' },
    { label: 'Job Applications', value: 'jobs', url: '/admin/applications/jobs' },
    { label: 'Interviews', value: 'interviews', url: '/admin/applications/interviews' },
    { label: 'Case Study', value: 'case-study', url: '/admin/applications/case-study' },
    { label: 'Settings', value: 'settings', url: '/admin/applications/settings' },
    { label: 'Assessments', value: 'assessments', url: '/admin/applications/assessments' },
    { label: 'Documents', value: 'documents', url: '/admin/applications/documents' },
  ]

  return (
    <Tabs.Root value={activeTab} lazyMount unmountOnExit variant='line'>
      <Tabs.List className='flex justify-center p-4' bg='white' w='100vw'>
        {atsModules.map((ats, index) => (
          <GradientTab
            key={index}
            value={ats.value}
            variant='primary'
            activeTab={activeTab}
            onClick={() => navigate(ats.url)}
          >
            {ats.label}
          </GradientTab>
        ))}
      </Tabs.List>
    </Tabs.Root>
  );
};

export const UserPerformanceNav = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const getActiveTab = () => {
    if (pathname.includes('/user/performance/okr')) return 'okr';
    if (pathname.includes('/user/performance/department')) return 'department';
    if (pathname.includes('/user/performance/appraisal')) return 'appraisal';
    return 'okr';
  };

  const activeTab = getActiveTab();

  const performanceModules = [
    { label: 'My OKR', value: 'okr', url: '/user/performance/okr' },
    { label: 'Department Performance', value: 'department', url: '/user/performance/department' },
    { label: 'Appraisal', value: 'appraisal', url: '/user/performance/appraisal' },
  ];

  return (
    <Tabs.Root value={activeTab} lazyMount unmountOnExit variant='line'>
      <Tabs.List className='flex justify-start p-4' bg='#0C111D' w='100vw'>
        {performanceModules.map((p, index) => (
          <GradientTab
            key={index}
            value={p.value}
            variant='primary'
            activeTab={activeTab}
            onClick={() => navigate(p.url)}
          >
            {p.label}
          </GradientTab>
        ))}
      </Tabs.List>
    </Tabs.Root>
  );
}