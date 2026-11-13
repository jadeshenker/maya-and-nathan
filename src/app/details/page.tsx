import Nav from "@/components/Nav";

export const metadata = { title: "Wedding Details · Maya & Nathan" };

export default function DetailsPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
        <h1 className="font-script text-5xl sm:text-6xl -rotate-1">Wedding Details</h1>
        <p className="font-hand text-2xl text-ink/60">coming soon</p>
      </div>
    </main>
  );
}
