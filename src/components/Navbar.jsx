import { Dumbbell } from "lucide-react";
import { StarPlus } from "lucide-react";

function Navbar() {
  return (
    <>
    <div className="flex justify-between items-center h-12">
        <div className="flex gap-3 mx-3">
            <Dumbbell/>
            <div className="font-bold">Clause</div>
        </div>
        <div className="flex gap-6">
            <div>Home</div>
            <div>About Us</div>
            <div>Features</div>
            <div>Services</div>
        </div>
        <div className="flex gap-4 mx-4">
            <button className="bg-white rounded-3xl px-2 text-green-800 border-2">Login</button>
            <button className="bg-green-800 rounded-3xl text-white px-2 ">Get in touch</button>
        </div>
    </div>
  
    </>   
  );
}

export default Navbar;