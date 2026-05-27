import { Sidebar } from "@/components/Sidebar";
import { ContentArea } from "@/components/ContentArea";
import { MobileNav } from "@/components/MobileNav";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center p-4 lg:p-8">
      <MobileNav />
      <div className="w-full max-w-7xl bg-background-secondary border border-border rounded-lg overflow-hidden shadow-2xl flex flex-col lg:flex-row lg:h-[90vh] mt-16 lg:mt-8">
        <div className="hidden lg:block">
          <Sidebar />
        </div>
        <ContentArea />
      </div>
    </div>
  );
}