import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { Download, ExternalLink } from "lucide-react";

export const metadata = {
  title: "CV",
  description: "Ziad Elsayed Abo Elenien - Curriculum Vitae",
};

const BLUR_FADE_DELAY = 0.04;

function driveId(url: string): string | null {
  if (!url) return null;
  const matchPath = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (matchPath) return matchPath[1];
  const matchQuery = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (matchQuery) return matchQuery[1];
  if (/^[a-zA-Z0-9_-]{20,}$/.test(url)) return url;
  return null;
}

export default function CvPage() {
  const fileId = driveId(DATA.cvDriveUrl);
  const previewUrl = fileId
    ? `https://drive.google.com/file/d/${fileId}/preview`
    : "";
  const downloadUrl = fileId
    ? `https://drive.google.com/uc?export=download&id=${fileId}`
    : "#";

  return (
    <main className="min-h-dvh flex flex-col items-center gap-10 px-4 pt-16 sm:pt-20 pb-32">
      <div className="w-full max-w-lg flex flex-col items-center gap-2 text-center">
        <BlurFadeText
          delay={BLUR_FADE_DELAY}
          className="text-3xl sm:text-4xl font-semibold tracking-tighter"
          yOffset={8}
          text="My CV"
        />
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <p className="text-muted-foreground md:text-lg text-balance">
            View it online or download a copy.
          </p>
        </BlurFade>
      </div>

      <BlurFade
        delay={BLUR_FADE_DELAY * 3}
        className="w-full max-w-lg flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <Button asChild size="lg" className="w-full sm:w-auto gap-2">
          <a
            href={DATA.cvDriveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink className="size-4" aria-hidden />
            Open CV
          </a>
        </Button>
        <Button asChild size="lg" variant="outline" className="w-full sm:w-auto gap-2">
          <a href={downloadUrl}>
            <Download className="size-4" aria-hidden />
            Download CV
          </a>
        </Button>
      </BlurFade>

      {previewUrl && (
        <BlurFade
          delay={BLUR_FADE_DELAY * 4}
          className="w-full max-w-lg"
        >
          <div className="w-full rounded-2xl border bg-card shadow-lg ring-1 ring-border overflow-hidden">
            <div className="h-[75vh] w-full">
              <iframe
                src={previewUrl}
                title="CV Preview"
                className="h-full w-full"
                allowFullScreen
              />
            </div>
          </div>
        </BlurFade>
      )}
    </main>
  );
}