import * as React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Breadcrumb } from '@chakra-ui/react';
import { RiHome6Line } from 'react-icons/ri';

type Crumb = {
  label: React.ReactNode;
  href?: string;
  to?: string;
  isCurrent?: boolean;
};

type AppBreadcrumbProps = {
  items: Crumb[];
  showHome?: boolean;
  homeHref?: string;
  homeIcon?: React.ReactNode;
} & React.ComponentProps<typeof Breadcrumb.Root>;

export const PageBreadcrumb: React.FC<AppBreadcrumbProps> = ({
  items,
  showHome = true,
  homeHref = '/',
  homeIcon = <RiHome6Line color='#667085' />,
  ...rootProps
}) => {
  const fullItems: Crumb[] = showHome ? [{ label: homeIcon, href: homeHref }, ...items] : items;

  return (
    <Breadcrumb.Root {...rootProps}>
      <Breadcrumb.List gap={5}>
        {fullItems.map((item, idx) => (
          <React.Fragment key={idx}>
            <Breadcrumb.Item>
              {item.isCurrent ? (
                <Breadcrumb.CurrentLink className='bg-[#F9FAFB] font-semibold text-[#344054] p-1 rounded-md'>
                  {item.label}
                </Breadcrumb.CurrentLink>
              ) : item.to ? (
                <Breadcrumb.Link asChild className='text-[#475467] font-medium cursor-pointer'>
                  <RouterLink to={item.to}>{item.label}</RouterLink>
                </Breadcrumb.Link>
              ) : item.href ? (
                <Breadcrumb.Link href={item.href} className='text-[#475467] font-medium cursor-pointer'>
                  {item.label}
                </Breadcrumb.Link>
              ) : (
                <Breadcrumb.Link className='text-[#475467] font-medium cursor-pointer'>
                  {item.label}
                </Breadcrumb.Link>
              )}
            </Breadcrumb.Item>
            {idx < fullItems.length - 1 && <Breadcrumb.Separator color='#D0D5DD' />}
          </React.Fragment>
        ))}
      </Breadcrumb.List>
    </Breadcrumb.Root>
  );
}