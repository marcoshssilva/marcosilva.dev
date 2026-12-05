import { Box, Container, Typography } from "@mui/material";

import FormContactMe from "@/app/components/form-contact-me/FormContactMe";
import PixelDevCard from "@/app/components/pixel-dev-card/PixelDevCard";

export default function SectionContactMe() {
  return (
    <Box
      component="section"
      id="section-contact-me"
      aria-labelledby="section-contact-me-heading"
      className="section-contact-me"
      sx={{ pt: { xs: 6, md: 9 }, pb: { xs: 14, md: 17 }, scrollMarginTop: "6rem" }}
    >
      <Container>
        <Typography
          id="section-contact-me-heading"
          variant="h2"
          className="section-contact-me-title"
          sx={{ mb: { xs: 2.5, md: 4 } }}
        >
          #Contate-me
        </Typography>

        <Box className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
          <Box className="flex min-w-0">
            <PixelDevCard />
          </Box>
          <FormContactMe />
        </Box>
      </Container>
    </Box>
  );
}
