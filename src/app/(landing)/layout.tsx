import type { ReactNode } from 'react';

import { HomeLayout } from 'fumadocs-ui/layouts/home';

import { HomeHeader } from '@/components/site-header';
import { baseOptions } from '@/lib/layout-shared';

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <HomeLayout {...baseOptions()} slots={{ header: HomeHeader }}>
      {children}
    </HomeLayout>
  );
};

export default Layout;
