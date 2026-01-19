import { useLocation, useNavigate } from 'react-router-dom';
import { Tabs } from '@chakra-ui/react';
import { GradientTab } from '../tab/gradient-tab';

interface NavModule {
  label: string;
  value: string;
  url: string;
}

interface SubNavProps {
  activeTab: string;
  modules: NavModule[];
  bg?: string;
  justify?: string;
}

const SubNav = ({ activeTab, modules, bg = 'white', justify = 'center' }: SubNavProps) => {
  const navigate = useNavigate();

  return (
    <Tabs.Root value={activeTab} lazyMount unmountOnExit variant='line'>
      <Tabs.List className={`flex justify-${justify} p-4`} bg={bg} w='100vw'>
        {modules.map((module, index) => (
          <GradientTab
            key={index}
            value={module.value}
            variant='primary'
            activeTab={activeTab}
            onClick={() => navigate(module.url)}
          >
            {module.label}
          </GradientTab>
        ))}
      </Tabs.List>
    </Tabs.Root>
  );
};

export const AtsNav = () => {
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

  const atsModules = [
    { label: 'Dashboard', value: 'dashboard', url: '/admin/applications' },
    { label: 'Job Applications', value: 'jobs', url: '/admin/applications/jobs' },
    { label: 'Interviews', value: 'interviews', url: '/admin/applications/interviews' },
    { label: 'Case Study', value: 'case-study', url: '/admin/applications/case-study' },
    { label: 'Settings', value: 'settings', url: '/admin/applications/settings' },
    { label: 'Assessments', value: 'assessments', url: '/admin/applications/assessments' },
    { label: 'Documents', value: 'documents', url: '/admin/applications/documents' },
  ];

  return <SubNav activeTab={getActiveTab()} modules={atsModules} />;
};


export const EmployeesNav = () => {
  const { pathname } = useLocation();

  const getActiveTab = () => {
    if (pathname.includes('/admin/employees/all') || pathname.includes('/admin/employees/:id')) return 'all-employees';
    if (pathname.includes('/admin/employees/pending-onboarding')) return 'pending-onboarding';
    if (pathname.includes('/admin/employees/ongoing-onboarding')) return 'ongoing-onboarding';
    return 'all-employees';
  };

  const employeeModules = [
    { label: 'Employees Database', value: 'all-employees', url: '/admin/employees/all' },
    { label: 'Pending Onboarding', value: 'pending-onboarding', url: '/admin/employees/pending-onboarding' },
    { label: 'Ongoing Onboarding', value: 'ongoing-onboarding', url: '/admin/employees/ongoing-onboarding' },
  ];

  return <SubNav activeTab={getActiveTab()} modules={employeeModules} />;
};

export const UserPerformanceNav = () => {
  const { pathname } = useLocation();

  const getActiveTab = () => {
    if (pathname.includes('/user/performance/okr')) return 'okr';
    if (pathname.includes('/user/performance/department')) return 'department';
    if (pathname.includes('/user/performance/appraisal')) return 'appraisal';
    return 'okr';
  };

  const performanceModules = [
    { label: 'My OKR', value: 'okr', url: '/user/performance/okr' },
    { label: 'Department Performance', value: 'department', url: '/user/performance/department' },
    { label: 'Appraisal', value: 'appraisal', url: '/user/performance/appraisal' },
  ];

  return <SubNav activeTab={getActiveTab()} modules={performanceModules} bg='#0C111D' justify='start' />;
};

export const UserDocumentsNav = () => {
  const { pathname } = useLocation();

  const getActiveTab = () => {
    if (pathname.includes('/user/documents/personal-documents')) return 'personal-documents';
    if (pathname.includes('/user/documents/company-documents')) return 'company-documents';
    if (pathname.includes('/user/documents/sop-library')) return 'sop-library';
    if (pathname.includes('/user/documents/company-policies')) return 'company-policies';
    return 'personal-documents';
  };

  const documentsModules = [
    { label: 'Personal Documents', value: 'personal-documents', url: '/user/documents/personal-documents' },
    { label: 'Department Documents', value: 'company-documents', url: '/user/documents/company-documents' },
    { label: 'SOP Library', value: 'sop-library', url: '/user/documents/sop-library' },
    { label: 'Company Policies', value: 'company-policies', url: '/user/documents/company-policies' },
  ];

  return <SubNav activeTab={getActiveTab()} modules={documentsModules} bg='#0C111D' justify='start' />;
};

export const CompanyNav = () => {
  const { pathname } = useLocation();

  const getActiveTab = () => {
    if (pathname.includes('user/company/details')) return 'company-details';
    if (pathname.includes('user/company/employees')) return 'company-employees';
    if (pathname.includes('user/company/communications')) return 'company-communications';
    return 'company-details';
  };

  const companyModules = [
    { label: 'Company Details', value: 'company-details', url: '/user/company/details' },
    { label: 'Employees', value: 'company-employees', url: '/user/company/employees' },
    { label: 'Communications', value: 'company-communications', url: '/user/company/communications' },
  ];

  return <SubNav activeTab={getActiveTab()} modules={companyModules} bg='#0C111D' justify='start' />;
}


export const MyHRNav = () => {
  const { pathname } = useLocation();
  const getActiveTab = () => {
    if (pathname.includes('/user/my-hr/leave-management')) return 'leave-management';
    if (pathname.includes('/user/my-hr/payslips')) return 'payslips';
    if (pathname.includes('/user/my-hr/benefits')) return 'benefits';
    if (pathname.includes('/user/my-hr/holidays')) return 'holidays';
    if (pathname.includes('/user/my-hr/ats')) return 'ats';
    if (pathname.includes('/user/my-hr/approvals')) return 'approvals';
    return 'leave-management';
  };

  const activeTab = getActiveTab();

  const myHRModules = [
    { label: 'Leave Management', value: 'leave-management', url: '/user/my-hr/leave-management' },
    { label: 'Payslips', value: 'payslips', url: '/user/my-hr/payslips' },
    { label: 'Benefits', value: 'benefits', url: '/user/my-hr/benefits' },
    { label: 'Holidays', value: 'holidays', url: '/user/my-hr/holidays' },
    { label: 'ATS', value: 'ats', url: '/user/my-hr/ats' },
    { label: 'Approvals', value: 'approvals', url: '/user/my-hr/approvals' },
  ]

  return <SubNav activeTab={activeTab} modules={myHRModules} bg='#0C111D' justify='start' />;
}