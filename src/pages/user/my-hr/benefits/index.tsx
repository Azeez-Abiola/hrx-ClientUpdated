import { DataListCards, DataListCardsProps } from "@/components/common/cards/data-list-cards";
import MetricCard, { CardProps } from "@/components/common/cards/metric-card";
import DateRangePicker from "@/components/ui/date-range-picker";
import { PageTitle } from "@/components/ui/page-title";
import { Flex } from "@chakra-ui/react";

export default function Benefits() {
    return (
        <>
            <PageTitle mb={6} title="Benefits" />
            <MetricCard defaultWidth={'1216px'} cardData={cardData} />
            <Flex my={3} mt={6} gap={3}>
                <DataListCards width={'30%'} data={FinancialBenefit} />
                <DataListCards width={'70%'} data={HealthWellnessBenefits} />
            </Flex>
            <Flex my={3} gap={3}>
                <DataListCards width={'70%'} data={LifestyleWorkFlexibility} />
                <DataListCards width={'30%'} data={CareerDevelopment} />
            </Flex>
            <DateRangePicker value={{ startDate: '', endDate: '' }} onChange={() => { }} />
        </>
    )
}

const cardData: CardProps[] = [
    {
        icon: '/icons/multi-checks.svg',
        title: 'Total Benefits Available',
        number: 16,
        menu: true
    },
    {
        icon: '/icons/clock.svg',
        title: 'Redeemable Allowances',
        number: '₦45,000',
        trend: true,
        trendChange: '20%',
        trendText: 'Left'
    },
    {
        icon: '/icons/health.svg',
        title: 'Next Health Check-up',
        button: true,
        buttonText: 'Change Date',
        date: '27th Oct 2023',
        isDateHighlighted: true,
        menu: true
    }
]

const FinancialBenefit: DataListCardsProps = {
    icon: '/icons/briefcase-add.svg',
    title: 'Financial Benefits',
    subText: 'Your salary, bonuses, and other monetary perks.',
    dataList: [
        {
            title: 'Monthly Salary',
            value: '₦1,250,000 net',
        },
        {
            title: '13th Month Pay',
            value: 'Eligible (Paid in Dec)',
            highlighted: true,
        },
        {
            title: 'Transport Allowance',
            value: '₦20,000/month',
        },
        {
            title: 'Pension Contribution',
            value: '7.5% employee',
        },
        {
            title: 'Performance Bonus',
            value: 'Quarterly (OKR based)',
            highlighted: true,
        },
    ],
    buttonText: 'Download Payslip'
}

const HealthWellnessBenefits: DataListCardsProps = {
    icon: '/icons/health.svg',
    title: 'Health & Wellness Benefits',
    subText: 'Stay healthy with our medical and wellness programs.',
    dataList: [
        {
            title: 'Stay healthy with our medical and wellness programs.',
            value: 'AXA Mansard Plan',
        },
        {
            title: 'Life Insurance',
            value: 'AXA Mansard Plan',
        },
        {
            title: 'Dental & Eye Care',
            value: '1 free check-up per year'
        },
        {
            title: 'Wellness Allowance',
            value: '₦10,000/month for gym or wellness'
        },
        {
            title: 'Annual Medical Check',
            value: 'Next: August 24, 2025',
            highlighted: true
        }
    ],
    buttonText: 'Contact Medical Service'
}

const LifestyleWorkFlexibility: DataListCardsProps = {
    icon: '/icons/briefcase-add.svg',
    title: 'Lifestyle & Work Flexibility',
    subText: 'Enjoy work-life balance and extra perks.',
    dataList: [
        {
            title: 'Annual Leave',
            value: '20 working days/year'
        },
        {
            title: 'Public Holidays',
            value: 'As per FG schedule'
        },
        {
            title: 'Flexible Work',
            value: 'Hybrid (2 onsite days)',
        },
        {
            title: 'Staff Discounts',
            value: 'Up to 30% off company products',
            highlighted: true
        }
    ],
    buttonText: 'Request Leave'
}

const CareerDevelopment: DataListCardsProps = {
    icon: '/icons/briefcase-star.svg',
    title: 'Career Development',
    subText: 'Opportunities to grow your skills and career.',
    dataList: [
        {
            title: 'Annual Training Budget',
            value: '₦150,000'
        },
        {
            title: 'Online Learning Access',
            value: 'Udemy subscription',
        },
        {
            title: 'Study Leave',
            value: 'Up to 10 paid days/year'
        }
    ],
    buttonText: 'Request Training'
}