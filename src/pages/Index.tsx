import { LangProvider } from "@/lib/i18n";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Vulnerabilities from "@/components/sections/Vulnerabilities";
import FindMe from "@/components/sections/FindMe";
import Work from "@/components/sections/Work";
import Credentials from "@/components/sections/Credentials";
import Stack from "@/components/sections/Stack";
import Methodology from "@/components/sections/Methodology";
import Footer from "@/components/sections/Footer";

export default function Index() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />
        <Vulnerabilities />
        <FindMe />
        <Work />
        <Credentials />
        <Stack />
        <Methodology />
      </main>
      <Footer />
    </LangProvider>
  );
}
