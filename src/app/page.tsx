import Desktop from "@/components/os/Desktop";

// Concept: a hand-drawn "operating system". Click desktop icons to go
// to full pages of wedding info. (The original landing page lives on `main`.)
export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Desktop />
    </main>
  );
}
