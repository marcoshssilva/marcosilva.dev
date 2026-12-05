'use client'

import React from "react";
import {
  ThemeProvider,
  createTheme,
  Box
} from "@mui/material";

import MenuComponent from "./components/menu/menu";
import HeaderHelloComponent from "./components/header-hello/header-hello";
import SectionContactMe from "@/app/components/section-contact-me/SectionContactMe";
import SectionProjects from "@/app/components/section-projects/SectionProjects";
import SectionAboutme from "@/app/components/section-aboutme/SectionAboutme";
import Background from "@/app/components/background/background";
import FooterMenu from "@/app/components/footer-menu/FooterMenu";

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
});

export default function Home() {
  return (
    <>
      <ThemeProvider theme={darkTheme}>
        <MenuComponent />
        <Box component="article" className="portfolio-article">
          <Background />
          <HeaderHelloComponent />
          <SectionProjects />
          <SectionAboutme />
          <SectionContactMe />
        </Box>
        <FooterMenu />
      </ThemeProvider>
    </>
  );
}
