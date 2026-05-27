import { TicketForm } from "@/components/visit/TicketForm";
import Image from "next/image";

export default function VisitPage() {
  return (
    <main className="min-h-screen relative flex items-center justify-center p-6">
      
      {/* Background Image Parallax effect is handled by global css but we'll put an image here */}
      <div className="fixed inset-0 -z-10">
        <Image 
          src="https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=2000"
          alt="Sanctuary Landscape"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-forest-900/30 backdrop-blur-[2px]" />
      </div>

      <TicketForm />

    </main>
  );
}
