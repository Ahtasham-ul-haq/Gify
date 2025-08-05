import Navbar from "@/components/Navbar";
import SkeletonGrid from "@/components/SkeletonGrid";
import Trendings from "@/components/Trendings";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <SkeletonGrid />
      <Trendings />
    </div>
  );
}
