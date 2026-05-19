"use client";
import { useSession,signOut } from "@/lib/auth-client";
import { Avatar, Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link"
import { redirect } from "next/navigation";


const Navbar = () => {
  const {data, isPending} = useSession()
  const user = data?.user;
  console.log(user);

  const handleSignOut = async() =>{
    await signOut();
     redirect("/login");
  }
  
  return (
    <nav className=" flex justify-between items-center p-5 bg-white">
      <ul className="flex gap-3 justify-center items-center">
        <li>
          <Link href={"/"}>Home</Link>
        </li>
        <li>
          <Link href={"/destinations"}>Destinations</Link>
        </li>
        <li>
          <Link href={"/my bookings"}>My Bookings</Link>
        </li>
        <li>
          <Link href={"/admin"}>Admin</Link>
        </li>
        <li>
          <Link href={"/add-destination"}>Add Destination</Link>
        </li>
      </ul>

      <div>
        <Image
          src={"/assets/Wanderlast.png"}
          alt="navar logo"
          width={150}
          height={150}
        ></Image>
      </div>
      <ul className="flex gap-3 justify-center items-center">
        {user ? (
          <>
            <li>
              <Link href={"/profile"}>Profile</Link>
            </li>
            <li>
              <Avatar>
                <Avatar.Image alt={user?.name} src={user?.image} />
                <Avatar.Fallback>{user?.name.charAt(0)}</Avatar.Fallback>
              </Avatar>
            </li>
            <li>
              <Button
                onClick={handleSignOut}
                variant="outline"
                className="rounded-none text-red-500"
              >
                SingOut
              </Button>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link href={"/login"}>Login</Link>
            </li>
            <li>
              <Link href={"/sign-up"}>Sign Up</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar