import React, { useState,useEffect } from 'react'
import './index.css'
import { useNavigate } from 'react-router-dom'


const Runway_Management = () => {

    const navigate=useNavigate()

    const[runwaydata,setrunwaydata]=useState([])

    // add runway 
    const[addrunwaynumber,setAddrunwaynumber]=useState('')
    const[addairport,setAddairport]=useState('')
    const[addlength,setAddlength]=useState('')
    const[addwidth,setAddwidth]=useState('')
    const[addsurfacetype,setAddsurfacetye]=useState('')
    const[addorientation,setAddorientation]=useState('')
    const[addstatus,setAddstatus]=useState('')

    // edit runway
    const[editrunwayid,setEditrunwayid]=useState('')
    const[editrunwaynumber,setEditrunwaynumber]=useState('')
    const[editairport,setEditairport]=useState('')
    const[editlength,setEditlength]=useState('')
    const[editwidth,setEditwidth]=useState('')
    const[editsurfacetype,setEditsurfacetye]=useState('')
    const[editorientation,setEditorientation]=useState('')
    const[editstatus,setEditstatus]=useState('')
    const[runwaytoggle,setRunwaytoggle]=useState(false)









    function runway_data_fetching(){
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/runway/')
        .then((resp)=>resp.json())
        .then((data)=>setrunwaydata(data))
        .catch((error)=>console.log(error))
    }

    useEffect(()=>{
        runway_data_fetching()
    },[])


    function add_runway(){
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/runway/',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({
                'runway_number':addrunwaynumber,
                'airport_name':addairport,
                'length':addlength,
                'width':addwidth,
                'surface_type':addsurfacetype,
                'orientation':addorientation,
                'status':addstatus

            })
        })
        .then((resp)=>resp.json())
        .then((data)=>{console.log('successfullly added')
            setAddrunwaynumber('')
            setAddairport('')
            setAddlength('')
            setAddwidth('')
            setAddsurfacetye('')
            setAddorientation('')
            setAddstatus('')
            runway_data_fetching()
        })
    
    }


    function edit_runway(runway){
        setEditrunwayid(runway.runway_id)
        setEditrunwaynumber(runway.runway_number)
        setEditairport(runway.airport_name)
        setEditlength(runway.length)
        setEditwidth(runway.width)
        setEditsurfacetye(runway.surface_type)
        setEditorientation(runway.orientation)
        setEditstatus(runway.status)
        
        setRunwaytoggle(true)
    }



    function update(){
        fetch(`https://indian-airport-operations-management.onrender.com/api/v1/runway/${editrunwayid}/`,{
            method:'PUT',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({
                'runway_number':editrunwaynumber,
                'airport_name':editairport,
                'length':editlength,
                'width':editwidth,
                'surface_type':editsurfacetype,
                'orientation':editorientation,
                'status':editstatus



            })
        })
        .then((resp)=>resp.json())
        .then((data)=>{
            alert('edited success')
            setRunwaytoggle(false)

            runway_data_fetching()
        })
    }



    function delete_runway(id){
        fetch(`https://indian-airport-operations-management.onrender.com/api/v1/runway/${id}/`,{
            method:'DELETE',

        })
        .then((resp)=>resp.json())
        .then((data)=>{alert('delete successfully')
         runway_data_fetching()
    
    })


    }









  return (
    <div>

        {
            runwaytoggle &&(
                <div className='runway_edit_form'>

            
            <h1>Edit Runway Number</h1>
            <input type='text' value={editrunwaynumber} onChange={(e)=>setEditrunwaynumber(e.target.value)}/>
            

            <h1>Edit Airport Name</h1>
            <input type='text' value={editairport} onChange={(e)=>setEditairport(e.target.value)}/>
            

            <h1>Edit length</h1>
            <input type='text' value={editlength} onChange={(e)=>setEditlength(e.target.value)}/>
            

            
            <h1>Edit Width</h1>
            <input type='text' value={editwidth} onChange={(e)=>setEditwidth(e.target.value)}/>

            <h1>Edit Surface Type</h1>
            <input type='text' value={editsurfacetype} onChange={(e)=>setEditsurfacetye(e.target.value)}/>
        
    
            <h1>Edt Orientation</h1>
            <input type='text' value={editorientation} onChange={(e)=>setEditorientation(e.target.value)}/>
           
            <h1>Edit Status</h1>
            <input type='text' value={editstatus} onChange={(e)=>setEditstatus(e.target.value)}/>
            <button onClick={()=>setRunwaytoggle(false)}>Clear</button>
            <button onClick={update}>Update</button>
    

                </div>
            )
        }



































        <div className='add_runway_container'>
            <div className='add_runway_card'>
            <h1>Add Runway Number</h1>
            <input type='text' value={addrunwaynumber} onChange={(e)=>setAddrunwaynumber(e.target.value)}/>
            </div>

             <div className='add_runway_card'>
            <h1>Add Airport Name</h1>
            <input type='text' value={addairport} onChange={(e)=>setAddairport(e.target.value)}/>
            </div>

             <div className='add_runway_card'>
            <h1>Add length</h1>
            <input type='text' value={addlength} onChange={(e)=>setAddlength(e.target.value)}/>
            </div>

            <div className='add_runway_card'>
            <h1>Add Width</h1>
            <input type='text' value={addwidth} onChange={(e)=>setAddwidth(e.target.value)}/>
            </div>
            <div className='add_runway_card'>
            <h1>Add Surface Type</h1>
            <input type='text' value={addsurfacetype} onChange={(e)=>setAddsurfacetye(e.target.value)}/>
            </div>
            <div className='add_runway_card'>
            <h1>Add Orientation</h1>
            <input type='text' value={addorientation} onChange={(e)=>setAddorientation(e.target.value)}/>
            </div>

            <div className='add_runway_card'>
            <h1>Add Status</h1>
            <input type='text' value={addstatus} onChange={(e)=>setAddstatus(e.target.value)}/>
            </div>
            <button onClick={add_runway}>Add</button>

        </div>

        <div>
            
            <table>
                       <tr>
                            <th>Runway Number</th>
                            <th>Airport Name</th>
                            <th>Length</th>
                            <th>Width</th>
                            <th>Surface Type</th>
                            <th>Orientation</th>
                            <th>Status</th>
                            <th>Action</th>

                        </tr>
                        {
                            runwaydata.map((runway)=>(
                                <tr>
                                    <td>{runway.runway_number}</td>
                                    <td>{runway.airport_name}</td>
                                    <td>{runway.length}</td>
                                    <td>{runway.width}</td>
                                    <td>{runway.surface_type}</td>
                                    <td>{runway.orientation}</td>
                                    <td className='runway_status'>{runway.status}</td>
                                    <td><button onClick={()=>edit_runway(runway)}>Edit</button></td>
                                    <td><button onClick={()=>delete_runway(runway.runway_id)}>Delete</button></td>
                                </tr>
                            ))
                        }
            </table>
        </div>
        <button onClick={()=>navigate('/admin_portal')}>Back</button>
    </div>
  )
}

export default Runway_Management