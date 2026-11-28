import React, { useState } from 'react'
import { useEffect } from 'react'
import './index.css'







const Admin_staff = () => {


    // total counts

 





    //retring employes
    const[airportstaff,setAirportstaff] =useState([])



const [departmentDropdown, setDepartmentDropdown] = useState(false)

    //total departments and salaries

    const totalsalaries=airportstaff.reduce((acc,emp)=>(acc+Number(emp.employee_salary)),0);
    const totaldepartments=airportstaff.map((each)=>(each.employee_department.length))

    // admin adding employe 
    const[addemployeename,setAddemployeename]=useState('')
    const[addemployeeemail,setAddemployeeemail]=useState('')
    const[addemployeeage,setAddemployeeage]= useState('')
    const[addemployeedepartment,setAddemployeedepartment]=useState('')
    const[addemployeesalary,setAddemployeesalary]=useState('')

    //admin filtering employee via department
    const[adminsearchemployee,setAdminsearchemployee]=useState('')

    //admin editing employees
    const[editemployeeid,setEditemployeeid]=useState('')
    const[editemployeename,setEditemployeename]=useState('')
    const[editemployeeemail,setEditemployeeemail]=useState('')
    const[editemployeeage,setEditemployeeage]= useState('')
    const[editemployeedepartment,setEditemployeedepartment]=useState('')
    const[editemployeesalary,setEditemployeesalary]=useState('')
    const[toggle,setToggle] =useState(false)


    
    // const[totalemployees,setTotalemployees]=airportstaff.length
    // const[totaldepartments,setTotaldepartments]=useState('')
    // const[totalsalaries,setTotalsalaries]=useState('')










    function retriving_airport_staff(){
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/airport_staff/')
        .then((res)=>res.json())
        .then((data)=>setAirportstaff(data))
        .catch((error)=>console.log(error))
    }

    useEffect(()=>{
        retriving_airport_staff()
    },[])


    // admin posting employe details to backend

    function posting_employe_details(){
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/airport_staff/',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({
                'employee_name':addemployeename,
                'employee_email':addemployeeemail,
                'employee_age':addemployeeage,
                'employee_department':addemployeedepartment,
                'employee_salary':addemployeesalary
            })
        })
        .then((resp)=>resp.json())
        .then((data)=>{alert('employee added success')
            setAddemployeename('')
            setAddemployeeemail('')
            setAddemployeeage('')
            setAddemployeedepartment('')
            setAddemployeesalary('')
            retriving_airport_staff()
        })
    }

//  admin searching employee
  function admin_searching_employee(){
    fetch('https://indian-airport-operations-management.onrender.com/api/v1/admin_searching/',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({'employee_department':adminsearchemployee})

    })
    .then((resp)=>resp.json())
    .then((data)=>{console.log(data)
        setAdminsearchemployee('')
        setAirportstaff(data)

    })
  }


  //admin editing employee


  function admin_editing(employee){
    setEditemployeeid(employee.id)
    setEditemployeename(employee.employee_name)
    setEditemployeeemail(employee.employee_email)
    setEditemployeeage(employee.employee_age)
    setEditemployeedepartment(employee.employee_department)
    setEditemployeesalary(employee.employee_salary)
    setToggle(true)

  }








  function admin_editing_employee(){
    fetch(`https://indian-airport-operations-management.onrender.com/api/v1/airport_staff/${editemployeeid}/`,{
        method:'PUT',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
            'employee_name':editemployeename,
            'employee_email':editemployeeemail,
            'employee_age':editemployeeage,
            'employee_department':editemployeedepartment,
            'employee_salary':editemployeesalary
        })
    })
    .then((resp)=>resp.json())
    .then((data)=>{alert('data updated success')
        setEditemployeename('')
        setEditemployeeemail('')
        setEditemployeeage('')
        setEditemployeedepartment('')
        setEditemployeesalary('')
        setToggle(false)
        retriving_airport_staff()
    })
  }


  
  //admin deleting employee

  function admin_deleting(id){
    fetch(`https://indian-airport-operations-management.onrender.com/api/v1/airport_staff/${id}/`,{
         method:'DELETE'
         
    })
    .then((resp)=>resp.json())
    .then((data)=>{alert('delete successfully')
        retriving_airport_staff()
    
    })

  }





































  return (
    <div>
        <div className='admin_employe_top_container'>
            <div className='admin_employe_top_card'>
                <h1>Total Employees {airportstaff.length}</h1>
            </div>
            <div className='admin_employe_top_card'>
                <h1>Total Departments 8</h1>
            </div>
            <div className='admin_employe_top_card'>
                <h1>Total Salaries ₹{totalsalaries}</h1>
            </div>
            
            

        </div>





        {
            toggle &&(
                <div className='admin_employe_editing_page'>
                    <h1>Employee Name</h1>
                    <input type='text' value={editemployeename} placeholder='Enter Employee Name' onChange={(e)=>setEditemployeename(e.target.value)}></input>
                    <h1>Employee Email</h1>
                    <input type='text' value={editemployeeemail} placeholder='Enter Employee Email' onChange={(e)=>setEditemployeeemail(e.target.value)}></input>
                    <h1>Employee Age</h1>
                    <input type='text' value={editemployeeage} placeholder='Enter Employee Age' onChange={(e)=>setEditemployeeage(e.target.value)}></input>
                    <h1>Employee Department</h1>
                    <input type='text' value={editemployeedepartment} placeholder='Enter Employee Department' onChange={(e)=>setEditemployeedepartment(e.target.value)}></input>
                    <h1>Employee Salary</h1>
                    <input type='text' value={editemployeesalary} placeholder='Enter Employee Salary' onChange={(e)=>setEditemployeesalary(e.target.value)}></input>
                    <div className='admin_employe_editng_buttons'>
                    <button onClick={()=>setToggle(false)}>Cancel</button>
                    <button onClick={admin_editing_employee}>Update</button>
                    </div>
                </div>
            )
        }













<div className='admin_add_employe_container'>

        <div className='admin_add_employee'>
        <input type='text' placeholder='Add Employee Name' value={addemployeename} onChange={(e)=>setAddemployeename(e.target.value)}/>
        <input type='text' placeholder='Add Employee Email' value={addemployeeemail} onChange={(e)=>setAddemployeeemail(e.target.value)}/>
        <input type='text' placeholder='Add Employee Age' value={addemployeeage} onChange={(e)=>setAddemployeeage(e.target.value)} />
        <input type='text' placeholder='Add Employee Department' value={addemployeedepartment} onChange={(e)=>setAddemployeedepartment(e.target.value)}/>
        <input type='text' placeholder='Add Employee Salary' value={addemployeesalary} onChange={(e)=>setAddemployeesalary(e.target.value)}/>
        
        <button onClick={posting_employe_details} className='admin_add_employee_btn'>+Add Employee</button>
        </div>
</div>



<div className='admin_employe_searchbar_container'>

    <div className='admin_department_input_wrapper'>

        <input
            type='text'
            value={adminsearchemployee}
            placeholder='Search Employee by Department'
            className='admin_employe_searchbar'
            onChange={(e) => setAdminsearchemployee(e.target.value)}
            onFocus={() => setDepartmentDropdown(true)}
            onBlur={() => setTimeout(() => setDepartmentDropdown(false), 150)}
        />

        {departmentDropdown && (
            <div className='admin_department_dropdown'>

                {[
                    'Cabin Crew',
                    'Ground Handling',
                    'Passenger Services',
                    'Customer Service',
                    'Baggage Handling',
                    'Engineering and Technical',
                    'Administration and HR',
                    'Finance and Accounts'
                ]
                    .filter((department) =>
                        department.toLowerCase().includes(adminsearchemployee.toLowerCase())
                    )
                    .map((department) => (
                        <div
                            key={department}
                            className='admin_department_option'
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                                setAdminsearchemployee(department)
                                setDepartmentDropdown(false)
                            }}
                        >
                            {department}
                        </div>
                    ))}

            </div>
        )}

    </div>

    <div>
        <button onClick={admin_searching_employee} className='admin_search_btn'>
            🔍︎Search
        </button>
    </div>

</div>































        <table className='admin_employe_table_container'>
            <tr className='admin_employe_table_heading'>
                <th>Employee Name</th>
                <th>Employee Email</th>
                <th>Employee Age</th>
                <th>Employee department</th>
                <th>Employee Salary</th>
                <th>Actions</th>
            </tr>
            {
                airportstaff.map((employee)=>(
                    <tr className='admin_employe_table_row' key={employee.id}>
                        <td>{employee.employee_name}</td>
                        <td>{employee.employee_email}</td>
                        <td>{employee.employee_age}</td>
                        <td>{employee.employee_department}</td>
                        <td>₹{employee.employee_salary}</td>
                        <button onClick={()=>admin_editing(employee)} className='admin_employe_edit_btn'>Edit</button>
                        <button onClick={()=> {if(window.confirm('Are you sure want to delete')){admin_deleting(employee.id)} else{alert('employee not deleted')}}} className='admin_employe_delete_btn'>Delete</button>
                    </tr>
                ))
            }
        </table>
    </div>

  )
}

export default Admin_staff