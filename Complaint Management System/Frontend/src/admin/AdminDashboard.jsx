import React, { useEffect, useState } from 'react'
import axios from 'axios'
import AdminComplaint from '../components/AdminComplaint';
const AdminDashboard = () => {
const[data,setData] = useState([]);

useEffect(()=>{
    axios.get('http://localhost:5000/test/AllComplaints')
    .then((res)=>{
        console.log(res.data);
        setData(res.data);
    })

},[])

  return (
    <div className='bg-gray-100'><h1 className='text-xl '>All Complaints</h1>

        {
             data.map((complaint,index) => (
                <AdminComplaint id={complaint._id} title={complaint.title} desc = {complaint.description} img={complaint.img} status={complaint.status} date={complaint.createdAt} user={complaint.userName} userEmail={complaint.userEmail} userId={complaint.userId}  />
            ))
        }
    </div>
    
    // admin should be able to see all complaints   
  )
}

export default AdminDashboard