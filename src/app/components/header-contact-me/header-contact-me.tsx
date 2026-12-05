import { Box, Container, Typography } from "@mui/material";

import FormContactMe from "@/app/components/form-contact-me/FormContactMe";
import PixelDevCard from "@/app/components/pixel-dev-card/PixelDevCard";

export default function HeaderContactMe() {
  return (
    <Box
      component="section"
      id="section-contact-me"
      aria-labelledby="contact-heading"
      className="background-contact-me"
      sx={{ pt: { xs: 6, md: 9 }, pb: { xs: 14, md: 17 }, scrollMarginTop: "6rem" }}
    >
      <Container>
        <Typography
          id="contact-heading"
          variant="h2"
          className="section-contactme-title"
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
