import { ILandingPage, IThumbnail } from "../@types/generated/contentful";
import {
  getContentfulEntries,
  seedContentfulRecords,
} from "../lib/api/contentful";
import Helmet from "../components/Navigation/Helmet";
import Layout from "components/Navigation/Layout";
import LandingPage from "components/LandingPage/LandingPage";

export async function getStaticProps() {
  const cRecords = await getContentfulEntries("thumbnail");
  const cLandingPage = await getContentfulEntries("landing-page");

  if (process.env.NODE_ENV === "production") {
    await seedContentfulRecords(cRecords.items as IThumbnail[]);
  }

  return {
    props: {
      landingPage: (cLandingPage.items[0] as ILandingPage) ?? null,
    },
  };
}

export default function Home({
  landingPage,
}: {
  landingPage: ILandingPage | null;
}) {
  return (
    <>
      <Helmet title="Home" />
      <Layout>
        <LandingPage landingPage={landingPage} />
      </Layout>
    </>
  );
}
