import { creditCardProps } from "@/types/types";
import Image from "next/image";

export default function CreditCard({ visa }: creditCardProps) {
  return (
    <div
      className={`w-full bg-linear-to-tr rounded-xl p-5 ${
        visa ? "from-violet-900 to-violet-500 " : "from-slate-900 to-slate-500"
      }`}
    >
      {/* Card header */}
      <div className="flex justify-between items-center">
        <span className="size-10">
          <Image
            src={"/images/subtract.svg"}
            alt="subtract icon"
            width={29}
            height={37}
          />
        </span>
        <div>
          {visa ? (
            <Image
              src={"/images/visa.svg"}
              alt="subtract icon"
              width={76}
              height={24}
            />
          ) : (
            <div className="flex items-center -space-x-5">
              <span className="size-10 bg-accent/20 rounded-full flex" />
              <span className="size-10 bg-accent/30 rounded-full flex" />
            </div>
          )}
        </div>
      </div>
      {/* Card Content */}
      <div className="mt-8 text-white space-y-3.5">
        <p className="text-xl font-bold">2253 4862 **** ****</p>
        <div className="flex justify-between items-center">
          <div>
            <p className="truncate text-xs">Card holder name</p>
            <p className="font-semibold truncate">John Carter</p>
          </div>

          <div>
            <p className="truncate text-xs">Expiry date</p>
            <p className="font-semibold truncate">02/30</p>
          </div>

          {/* Chip */}
          <span>
            <Image
              src={"/images/chip.svg"}
              alt="subtract icon"
              width={38}
              height={26}
            />
          </span>
        </div>
      </div>
    </div>
  );
}
