import { LandingPageFrame, type LandingPageProps } from "./LandingPageFrame";

const JESTUDIO_SOURCE_URL = `${import.meta.env.BASE_URL}landing-pages/jestudio.html`;

export function JeStudioLandingPage(props: LandingPageProps) {
  return (
    <LandingPageFrame
      {...props}
      title="JeStudio — We build the stuff people remember."
      sourceUrl={JESTUDIO_SOURCE_URL}
    />
  );
}
