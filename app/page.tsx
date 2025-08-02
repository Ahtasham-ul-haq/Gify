import { ModeToggle } from "@/components/ModeToggle";
import Navbar from "@/components/Navbar";
import Trendings from "@/components/Trendings";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <Trendings />
    </div>
  )
}
