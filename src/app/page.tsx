import fs from "fs";
import path from "path";
import { WavespaceRuntime } from "@/components/wavespace/WavespaceRuntime";

export default function Home() {
  const filePath = path.join(process.cwd(), "src", "app", "clean_body.html");
  const rawHtml = fs.readFileSync(filePath, "utf8");

  return (
    <>
      <div
        dangerouslySetInnerHTML={{ __html: rawHtml }}
        suppressHydrationWarning
      />
      <WavespaceRuntime />
    </>
  );
}
