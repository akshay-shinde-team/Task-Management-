import { NavLink } from "react-router-dom";
import { LayoutDashboard, FolderKanban, 
    ListTodo,
    CalendarDays,
    Users, Settings
 } from "lucide-react";



function Sidebar(){


    const menuItems = [{
        name:"Dashboard" , path:"/" ,icon: LayoutDashboard
    },
    {
        name:"Projects" , path:"/projects" , icon: FolderKanban
    },
    {
        name:"Tasks" , path:"/tasks", icon: ListTodo
    },
    {
        name:"Calendar", path:"/calendar", icon: CalendarDays
    },{
        name:"Team", path:"/team", icon:Users
    }

    ];


    return(
        <aside className="sidebar">
            <div className="sidebar-logo">
                <h2>Task Flow</h2>
            </div>

            {menuItems.map((item) => {

                const Icon = item.icon;

                return(
                <NavLink
                key={item.path}
                to={item.path}
                className={({isActive}) => 
                isActive ? "nav-link active": "nav-link"
                }
                
                >
                    <Icon size={19}/>
                    <span>{item.name}</span>
                </NavLink>
                );
            })}

            <div className="sidebar-bottom">
            <NavLink to="/settings" 
            className="nav-link"
            >
                <Settings size={19}/>
                <span>Settings</span>
            </NavLink>
            </div>



        </aside>
    );
}

export default Sidebar;