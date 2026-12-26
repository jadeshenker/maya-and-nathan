import { ViewTransition } from "react";
import Desktop from "@/components/os/Desktop";

// Concept: a hand-drawn "operating system". Click desktop icons to go
// to full pages of wedding info. (The original landing page lives on `main`.)
export default function Home() {
  return (
    // stays put underneath while a window opens or closes over it
    <ViewTransition
      enter={{ close: "desktop", default: "none" }}
      exit={{ open: "desktop", default: "none" }}
      default="none"
    >
      <main className="flex flex-1 flex-col">
        <Desktop />
      </main>
    </ViewTransition>
  );
}
