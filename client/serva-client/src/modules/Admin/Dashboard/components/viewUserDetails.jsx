import Button from "../../../../components/ui/selectButtons";
import { FaSearch } from "react-icons/fa";
import Dropdown from "../../../../components/ui/dropdown";
import { useState,useEffect,useRef, } from "react";
import Table from "../../../../components/ui/table";

export default function ViewUserDetails(){


    const filterValues = [
        {value:'details', label: "User Details"},
        { value: 'all', label: 'All users' },
        { value: 'customer', label: 'All Customers' },
        { value: 'provider', label: 'All Providers' },
        
        
    ];

    const [selectedFilter, setSelectedFilter]=useState('details');

    const [users, setUsers] = useState([
        {id:2344, name:"shamna",email:"shamna123@gamil.com", role:"customer"},
        {id:2343, name:"zuhail",email:"zuhailshalz@gmail.com", role:'provider'}
    ])

    const [isDropDownOpen, setIsDropDownOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event){
            
            if(dropdownRef.current && !dropdownRef.current.contains(event.target))
                {
                    setIsDropDownOpen(false);
                }
        }document.addEventListener("mousedown",handleClickOutside);
        return() => document.removeEventListener("mousedown",handleClickOutside);
    }, []);


    const filteredUsers = users.filter(user => 
        selectedFilter === 'all'?true : user.role === selectedFilter
    )

    const selectedLabel = filterValues.find(option => option.value === selectedFilter)?.label || "Select";

    const columns = [
        {header: "ID", accessor: "id"},
        {header: "NAME", accessor: "name"},
        {header: "EMAIL", accessor: "email"},
        {header: "ROLE", accessor: "role"}
    ]

    return(
        <section>
            <div className="mt-4 grid grid-cols-4 gap-4">
                <Button 
                className="" 
                icon={<FaSearch />} 
                label={selectedLabel} 
                iconPosition="right"
                variant="outline"
                onclick={()=> alert('Button clicked')}
                onIconClick={ () => setIsDropDownOpen(!isDropDownOpen)}
                ></Button>

                {isDropDownOpen && (
                    <div 
                    ref={dropdownRef}
                    className="absolute bg-white shadow-md p-2 rounded mt-2 z-10">
                        <Dropdown
                    options={filterValues}
                    selected={selectedFilter}
                    onSelect={(value) => {
                        setSelectedFilter(value);
                        setIsDropDownOpen(false)
                    }}
                    ></Dropdown>
                    <ul>
                        {filterValues.map(user => (
                            <li key={user.id}>{user.name} - {user.role} </li>
                        ))}
                    </ul>
                    </div>
                )}
                
                <Button 
                className="" 
                icon={<FaSearch />} 
                label="Manage Users" 
                iconPosition="right"
                variant="outline"
                ></Button>
                
            </div>
            {selectedFilter !=='details' &&
            <div className="mt-4">
                    <Table columns={columns} data={filteredUsers} EmptyMessage="No user Found" >
                </Table>
                </div>
                 }
        </section>
    )
}