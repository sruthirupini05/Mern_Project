import { Crown } from "lucide-react";
import { BicepsFlexed } from "lucide-react";

function Navbar() {
  return (
    <>
      <div className="flex justify-between px-4 py-2 bg-[#F6F6F4]">
        <div className="flex gap-10">
          <div className="flex gap-1">
            <div className="flex items-center">
              <Crown />
            </div>

            <div className="text-lg py-2 flex items-baseline font-bold">
              Clause
            </div>
          </div>

          <div className="flex gap-5 items-center-safe">
            <div>Solutions</div>
            <div>Customers</div>
            <div>Pricing</div>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <button className="bg-white px-5 py-2 rounded-xl text-[#044739]">
            Login
          </button>

          <button className="text-[#00bea7] px-5 py-2 rounded-xl bg-[#044739]">
            Start Now
          </button>
        </div>
      </div>
    </>
  );
}

export default Navbar;