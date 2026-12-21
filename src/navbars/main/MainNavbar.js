"use client";
import dynamic from "next/dynamic";
import { AppBar, Box, Drawer, IconButton, Toolbar } from "@mui/material";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  adminSectionsMobile,
  noAuthSectionsMobile,
  userSectionsMobile,
} from "./list-items";
import { BurgerMenu } from "../../components/BurgerMenu";
import { Menu } from "@mui/icons-material";
import Cart from "../../components/Cart";
import NotificationsBell from "../../components/NotificationsBell";
import { MainNavbarDesktop } from "./MainNavbarDesktop";

const SearchInput = dynamic(() => import("../../components/Search"), {
  ssr: false,
});

const MainNavbarMobile = ({ session, isSessionLoading }) => {
  const [openNavbar, setOpenNavbar] = useState(false);
  const isAuthenticated = !!session?.user;
  const isAdmin =
    session?.user?.role === "admin" || session?.user?.role === "superadmin";

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }

    setOpenNavbar(open);
  };

  const showSections = () => {
    if (!isAuthenticated) return noAuthSectionsMobile;

    if (isAdmin) {
      return adminSectionsMobile;
    } else {
      return userSectionsMobile;
    }
  };

  return (
    <Box
      width="100%"
      justifyContent="space-between"
      alignItems="center"
      sx={{ display: { xs: "flex", md: "none" } }}
    >
      <Link href="/">
        <Image
          src={"/images/texcocowhite.svg"}
          alt="ferreteria texcoco"
          width="90"
          height="60"
        />
      </Link>

      <Box display="flex" alignItems="center">
        <SearchInput />
        {!isAdmin && <Cart />}
        {isAuthenticated && <NotificationsBell />}
        <IconButton
          edge="start"
          aria-label="menu"
          disabled={isSessionLoading}
          onClick={toggleDrawer(true)}
          sx={(theme) => ({
            color: theme.palette.grey.light,
            marginLeft: "auto",
          })}
        >
          <Menu />
        </IconButton>
      </Box>

      <Drawer anchor="top" open={openNavbar} onClose={toggleDrawer(false)}>
        <BurgerMenu
          src={"/images/texcoco_logo2.svg"}
          toggleDrawer={toggleDrawer}
          sections={showSections()}
          showLogout={isAuthenticated}
        />
      </Drawer>
    </Box>
  );
};

export const MainNavbar = ({ ToolbarProps }) => {
  const { data: session, status } = useSession();
  // The account menus show login options or account options. While the session
  // is unknown they stay closed, so a logged-in customer is never offered to log in.
  const isSessionLoading = status === "loading";

  return (
    <AppBar sx={{ justifyContent: "center" }}>
      <Toolbar sx={ToolbarProps}>
        <MainNavbarDesktop session={session} isSessionLoading={isSessionLoading} />
        <MainNavbarMobile session={session} isSessionLoading={isSessionLoading} />
      </Toolbar>
    </AppBar>
  );
};
