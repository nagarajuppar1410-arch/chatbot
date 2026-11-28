
// import UserDetails from "./usesdetails";
// export default function navbar({name}) {
//   return(
//   <>
//   <h1>welcome to navbar</h1>
//   <h2>this is navbar</h2>
  
  
//   <UserDetails name={name} />
// </>
//   )
// }
"use client";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function Navbar() {
  const { name } = useContext(UserContext);
  return (
    <>
      <h1>welcome , {name}</h1>
    

    </>
  );
}