// // "use client";
// // import { useState, useEffect } from "react";

// // export default function Fetchdata() {
// //   const [count, setcount] = useState(0);
// //     const [second, setsecond] = useState(0);
// //   useEffect(() => {
// //     console.log("Count updated:", count);
// //   }, [count]);
// //   useEffect(() => {
// //     const timer = setInterval(() => {
// //         setsecond((prev)=>prev+1)
// //     }, 1000);
// //     return () => clearInterval(timer);
// //   }, []);

// //   return (
// //     <div>
      
// //       <p>Seconds: {second}</p>

// //     </div>
// //   );
// // }


// "use client"
// import { useState,useEffect } from "react"

// export default function Home(){
//   const [users,setUsers]=useState([])
//   useEffect(()=>{
//     async function fetchUsers(){
//       try{
// const response=await fetch("https://jsonplaceholder.typicode.com/users")
// const data=await response.json()
// setUsers(data)
       
//       }
//       catch(error){
//         console.log(error);
//       }
//     }
//     fetchUsers()
//   },[])
//   console.log(users) 
//   return(<>
//       {users.map((user)=>{
//         return(
//           <div key={user.id}>
//             <p>{user.name}</p>
//             <p>{user.email}</p>
//           </div>
//         )
//       })}
  
  
//   </>)
// }
"use client"
import { useState,useEffect } from "react"

export default function Home(){
  const [users,setUsers]=useState([])
  useEffect(()=>{
    async function fetchUsers(){
      try{
const response=await fetch("https://jsonplaceholder.typicode.com/users")
const data=await response.json()
setUsers(data)
       
      }
      catch(error){
        console.log(error);
      }
    }
    fetchUsers()
  },[])
  console.log(users) 
  return(<>
      {users.map((user)=>{
        return(
          <div key={user.id}>
            <p>{user.name}</p>
            <p>{user.email}</p>
          </div>
        )
      })}
  
  
  </>)
}
