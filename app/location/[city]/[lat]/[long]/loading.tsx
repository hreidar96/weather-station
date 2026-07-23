import { SunIcon } from "@heroicons/react/24/solid";

function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#394F68] to-[#183B7E] p-10 text-white">
      <SunIcon className="h-24 w-24 animate-spin text-yellow-400 [animation-duration:3s]" />
      <h1 className="mt-8 animate-pulse text-center text-2xl font-bold md:text-4xl">
        Hleð veðurupplýsingum…
      </h1>
    </div>
  );
}

export default Loading;
