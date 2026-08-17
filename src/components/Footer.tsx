import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="container-edit flex flex-col items-center justify-between gap-2 text-xs text-muted-2 sm:flex-row">
        <span>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <span>Direct-response video editing for DTC brands.</span>
      </div>
    </footer>
  );
}
