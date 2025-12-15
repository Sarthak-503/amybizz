'use client';
import React, { useCallback, useState } from 'react';
import Link from 'next/link';
import {
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Collapse,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Image from 'next/image';
import useTranslation from '@/hooks/useTranslation';
import { COMPONENT, LINK_HREF, NavigationLink } from '@/types';
import { useRouter, usePathname } from 'next/navigation';
import { navbarLinks } from '@/services/links';
import { useLocale, useTranslations } from 'next-intl';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import AmyBizzLogo from '/public/assets/logo/amybizz.webp';

const Header: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations();
  const [openDrawer, setOpenDrawer] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [menuLink, setMenuLink] = useState<string | null>(null);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(
    null
  );
  const { contactUs } = useTranslation({
    keys: ['contactUs'],
    module: 'header',
  });
  const activeNavLinks = navbarLinks
    .filter((link) => link.active)
    .filter(
      (link) => link.for === COMPONENT.BOTH || link.for === COMPONENT.NAVBAR
    )
    .sort((a, b) => a.priority - b.priority);
  const handleClick = () => {
    setOpenDrawer(false);
    router.push(`/${locale}${LINK_HREF.CONTACT_US}`);
  };

  // Fix the toggleDrawer function
  const toggleDrawer = useCallback(() => {
    setOpenDrawer((prev) => !prev); // Toggle the current state
    if (!openDrawer) {
      // If closing the drawer
      setExpandedMobileMenu(null);
    }
  }, [openDrawer]);

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    key: string
  ) => {
    setAnchorEl(event.currentTarget);
    setMenuLink(key);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuLink(null);
  };

  const handleMobileMenuToggle = (linkLabel: string) => {
    setExpandedMobileMenu(expandedMobileMenu === linkLabel ? null : linkLabel);
  };

  const handleMobileSubLinkClick = (href: string) => {
    router.push(`/${locale}${href}`);
    setOpenDrawer(false);
    setExpandedMobileMenu(null);
  };

  const drawer = (
    <Box sx={{ width: 250, p: 2 }}>
      {/* {activeNavLinks.map((link) => (
        <Box
          key={link.href}
          onClick={() => setOpenDrawer(false)}
        >
          <Link
            href={`/${locale}${link.href}`}
            style={{ textDecoration: 'none' }}
          >
            <Typography
              sx={{
                py: 1,
                color: 'secondary.main',
                '&:hover': { color: 'primary.main' },
              }}
            >
              {t(`footer.${link.key}`)}
            </Typography>
          </Link>
        </Box>
      ))} */}
      <List>
        {activeNavLinks.map((link) => {
          const hasSubLinks = link.sublinks && link.sublinks.length > 0;
          const isExpanded = expandedMobileMenu === link.key;

          return (
            <React.Fragment key={link.id}>
              <ListItem disablePadding>
                {hasSubLinks ? (
                  <ListItemButton
                    onClick={() => handleMobileMenuToggle(link.key)}
                  >
                    <ListItemText
                      primary={t(`footer.${link.key}`)}
                      sx={{ fontWeight: 500 }}
                    />
                    {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  </ListItemButton>
                ) : (
                  <Link
                    href={`/${locale}${link.href}`}
                    style={{
                      color: 'inherit',
                      margin: '0.5rem 0',
                      textDecoration: 'none',
                      fontWeight: 500,
                      width: '100%',
                    }}
                  >
                    <ListItemButton onClick={() => setOpenDrawer(false)}>
                      <ListItemText primary={t(`footer.${link.key}`)} />
                    </ListItemButton>
                  </Link>
                )}
              </ListItem>

              {hasSubLinks && (
                <Collapse
                  in={isExpanded}
                  timeout='auto'
                  unmountOnExit
                >
                  <List
                    component='div'
                    disablePadding
                  >
                    {link.sublinks?.map((sublink) => (
                      <ListItem
                        key={sublink.href}
                        disablePadding
                      >
                        <ListItemButton
                          sx={{ pl: 4 }}
                          onClick={() => handleMobileSubLinkClick(sublink.href)}
                        >
                          <ListItemText
                            primary={t(`footer.${sublink.key}`)}
                            sx={{
                              fontSize: '0.9rem',
                              // color: theme.palette.text.secondary,
                            }}
                          />
                        </ListItemButton>
                      </ListItem>
                    ))}
                  </List>
                </Collapse>
              )}
            </React.Fragment>
          );
        })}
      </List>
      <Button
        variant='contained'
        sx={{
          mt: 2,
          backgroundColor: 'primary.main',
          borderRadius: 22,
          height: 44,
          color: 'common.white',
        }}
        onClick={() => handleClick}
      >
        {contactUs}
      </Button>
    </Box>
  );

  return (
    <Box
      component='header'
      sx={{
        position: 'sticky',
        top: '54px',
        backgroundColor: 'common.white',
        boxShadow: 1,
        zIndex: 1000,
      }}
    >
      <Toolbar
        sx={{
          height: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          px: { xs: 2, md: 4 },
          maxWidth: 'xl',
          mx: 'auto',
          width: '100%',
        }}
      >
        {/* LEFT (mobile only): Menu Icon + Logo */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            flex: { xs: 1, md: 'unset' },
            gap: 2,
          }}
        >
          {/* Menu Icon */}
          <Box sx={{ display: { xs: 'block', md: 'none' } }}>
            <IconButton onClick={toggleDrawer}>
              <MenuIcon />
            </IconButton>
          </Box>
          <Box
            mx={3}
            mt={1.5}
          >
            {/* Logo */}
            <Link
              href='/'
              style={{ textDecoration: 'none' }}
            >
              <Image
                src={AmyBizzLogo}
                alt='amybizz logo'
                width={170}
                height={50}
                style={{ maxWidth: '100%' }}
              />
            </Link>
          </Box>
        </Box>

        {/* CENTER (desktop only): Navigation */}
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            gap: 7,
          }}
        >
          {activeNavLinks.map((link) => {
            const hasSubLinks = link.sublinks && link.sublinks.length > 0;

            // Helper function to check if a link or any of its sublinks is active
            const isLinkActive = (link: NavigationLink) => {
              const basePath = `/${locale}${link.href}`;
              const isBaseActive =
                pathname === basePath ||
                (link.href === LINK_HREF.HOME && pathname === `/${locale}`);

              // Check if any sublink is active
              const isSublinkActive =
                link.sublinks?.some(
                  (sublink) => pathname === `/${locale}${sublink.href}`
                ) || false;

              return isBaseActive || isSublinkActive;
            };
            const isActive = isLinkActive(link);
            return hasSubLinks ? (
              <Box
                key={link.href}
                sx={{ display: 'inline-block', mx: '1.2rem' }}
                onMouseEnter={(e) => handleMenuOpen(e, link.key)}
                onMouseLeave={handleMenuClose}
              >
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Typography
                    sx={{
                      cursor: 'pointer',
                      color: isActive ? 'secondary.dark' : 'black',
                      '&:hover': { color: 'primary.main' },
                    }}
                  >
                    {t(`footer.${link.key}`)}
                  </Typography>
                  <KeyboardArrowDownIcon
                    sx={{
                      fontSize: '1.2rem',
                      ml: 0.5,
                      color: isActive ? 'secondary.dark' : 'black',
                      transition: 'transform 0.3s ease',
                      transform:
                        Boolean(anchorEl) && menuLink === link.key
                          ? 'rotate(180deg)'
                          : 'rotate(0)',
                    }}
                  />
                </Box>

                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl) && menuLink === link.key}
                  onClose={handleMenuClose}
                  MenuListProps={{
                    onMouseLeave: handleMenuClose,
                    sx: {
                      pointerEvents: 'auto',
                    },
                  }}
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                  transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                  sx={{
                    pointerEvents: 'none',
                    '& .MuiPaper-root': {
                      pointerEvents: 'auto',
                      mt: 1,
                    },
                  }}
                >
                  {link.sublinks?.map((sublink) => (
                    <MenuItem
                      key={sublink.href}
                      onClick={() => {
                        router.push(`/${locale}${sublink.href}`);
                        handleMenuClose();
                      }}
                    >
                      {t(`footer.${sublink.key}`)}
                    </MenuItem>
                  ))}
                </Menu>
              </Box>
            ) : (
              <Link
                key={link.href}
                href={`/${locale}${link.href}`}
                style={{
                  textDecoration: 'none',
                }}
              >
                <Typography
                  sx={{
                    cursor: 'pointer',
                    position: 'relative',
                    fontWeight:
                      pathname === `/${locale}${link.href}` ||
                      (link.href === LINK_HREF.HOME &&
                        pathname === `/${locale}`)
                        ? 'bold'
                        : '',
                    color:
                      pathname === `/${locale}${link.href}` ||
                      (link.href === LINK_HREF.HOME &&
                        pathname === `/${locale}`)
                        ? 'secondary.dark'
                        : 'black',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      width: '0%',
                      height: '2px',
                      bottom: '-4px',
                      left: 0,
                      backgroundColor: 'secondary.dark',
                      transition: 'width 0.3s ease',
                    },
                    '&:hover': {
                      color: 'secondary.dark',
                    },
                    '&:hover::after': {
                      width: '100%',
                    },
                  }}
                >
                  {t(`footer.${link.key}`)}
                </Typography>
              </Link>
            );
          })}
        </Box>

        {/* RIGHT: Contact Button (desktop only) */}
        <Box sx={{ display: { xs: 'none', md: 'block' }, mx: 3 }}>
          <Button
            variant='contained'
            sx={{
              borderRadius: 20,
              backgroundColor: 'primary.main',
              color: 'common.white',
              px: 3,
            }}
            onClick={() => {
              router.push(`/${locale}${LINK_HREF.CONTACT_US}`);
            }}
          >
            {contactUs}
          </Button>
        </Box>
      </Toolbar>

      {/* Drawer for Mobile */}
      <Drawer
        anchor='left'
        open={openDrawer}
        onClose={toggleDrawer}
        ModalProps={{ keepMounted: true }}
        slotProps={{
          paper: {
            sx: {
              backgroundColor: 'common.white',
            },
          },
        }}
      >
        {drawer}
      </Drawer>
    </Box>
  );
};

export default Header;
