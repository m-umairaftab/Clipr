import { Box, Container } from "@/components/elements";
import { DownloadForm } from "@/components/ui/DownloadForm";
import { DownloadQueue } from "@/components/ui/DownloadQueue";

export function Section() {
  return (
    <Container css={{ padding: "30px 12%", display: "flex", gap: 20 }}>
      <Box
        css={{
          gap: 20,
          display: "flex",
          flexDirection: "column",
          width: "60%",
        }}
      >
        <DownloadForm />
      </Box>
      <Box
        css={{
          gap: 20,
          display: "flex",
          flexDirection: "column",
          width: "40%",
        }}
      >
        <DownloadQueue />
      </Box>
    </Container>
  );
}
