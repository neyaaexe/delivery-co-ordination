import API from "../../components/api";
import { useEffect, useState } from "react";
function AdminDashboard()
{
   const [users,setUsers]=useState([]);
   const displayUsers=async()=>{
   try{
    const response = await API.get("/api/users/getusers", {
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    }
})
    if (response.data.success===true)
    {
        setUsers(response.data.data)
    }
   }
   catch(error)
   {
    console.log(error)
   }

}
useEffect(() => {
    displayUsers();
}, []);
return(
    <>
    <table className="min-w-full border border-black ">
        <thead>
            <tr>
            <th className="border border-black px-4 py-2">S.No</th>
            <th className="border border-black px-4 py-2">Name</th>
            <th className="border border-black px-4 py-2">Email</th>
            <th className="border border-black px-4 py-2">Age</th>
            <th className="border border-black px-4 py-2">Role</th>
            </tr>
        </thead>

        <tbody>
            {users.map((user,index)=>(
                <tr key={user._id}>
                    <td className="border border-black px-4 py-2">{index + 1}</td>
                    <td className="border border-black px-4 py-2">{user.name}</td>
                    <td className="border border-black px-4 py-2">{user.email}</td>
                    <td className="border border-black px-4 py-2">{user.age}</td>
                    <td className="border border-black px-4 py-2">{user.role}</td>
                </tr>
            ))}
        </tbody>
    </table>
    </>
)
}

export default AdminDashboard