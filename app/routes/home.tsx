import type { Route } from "./+types/home";
import { About } from "../components/about";
import { Header } from "../components/header";
import ListProjects from "../components/project";
import Social from "../components/social";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Welcome to Redouane's Portfolio Site" },
    { name: "description", content: "Welcome to Redhouane S. website" },
  ];
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Social />
        <About />
        <ListProjects />
      </main>
    </>
  );
}
