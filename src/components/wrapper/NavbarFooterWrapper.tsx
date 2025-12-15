'use client';
import React, { useMemo } from 'react';
import { usePathname } from 'next/navigation';
import { LINK_HREF, NavBarFooterWrapperProps } from '@/types';
import { useLocale } from 'next-intl';
import Header from '@/components/header/Header';
import Footer from '@/components/footer/Footer';
import Navbar from '@/components/header/Navbar';

const NavbarWrapper: React.FC<NavBarFooterWrapperProps> = ({ children }) => {
  const pathname = usePathname();
  const locale = useLocale();

  const routesWithNavAndFooter = useMemo(
    () => [
      `/${locale}`,
      `/${locale}${LINK_HREF.SERVICES}`,
      `/${locale}${LINK_HREF.ABOUT_US}`,
      `/${locale}${LINK_HREF.CONTACT_US}`,
    ],
    [locale]
  );

  const servicesRoutePrefix = `/${locale}${LINK_HREF.SERVICES}`;

  const shouldShowNavAndFooter = useMemo(() => {
    // Check exact matches for static routes
    if (routesWithNavAndFooter.includes(pathname)) {
      return true;
    }
    // Check if path starts with product route prefix for dynamic routes
    if (pathname.startsWith(servicesRoutePrefix)) {
      return true;
    }
    return false;
  }, [pathname, routesWithNavAndFooter, servicesRoutePrefix]);

  return (
    <>
      {shouldShowNavAndFooter && <Navbar />}
      {shouldShowNavAndFooter && <Header />}
      {children}
      {shouldShowNavAndFooter && <Footer />}
    </>
  );
};

export default NavbarWrapper;
