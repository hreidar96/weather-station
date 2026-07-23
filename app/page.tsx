import CityPicker from "@/components/CityPicker";
import Card from "@/components/Card";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#394F68] to-[#183B7E] p-10">
      <Card className="mx-auto w-full max-w-4xl">
        <h1 className="mb-6 text-center text-3xl font-bold text-gray-100 sm:text-4xl lg:text-6xl">
          Veðurstöðin
        </h1>
        <p className="text-center text-xl text-gray-400">
          Rauntíma veðurupplýsingar og gervigreindarsamantekt fyrir hvaða stað
          sem er í heiminum
        </p>
        <hr className="my-10 border-gray-700" />
        <div className="rounded-xl bg-gradient-to-br from-[#394F68] to-[#183B7E] p-6">
          <CityPicker />
        </div>
      </Card>
      <footer className="mt-5 text-sm text-gray-300">
        <Link href="https://open-meteo.com/" className="hover:text-white">
          Veðurgögn frá Open-Meteo.com
        </Link>
      </footer>
    </div>
  );
}
