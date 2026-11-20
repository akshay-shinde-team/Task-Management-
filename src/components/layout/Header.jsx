import { Search, Bell, UserCircle } from "lucide-react"

function Header(){
return(
    <header className="header">
        <div className="header-title">
            <h3>Workspace</h3>
            <p>Work Efficiently</p>
        </div>
        <div className="header-actions">
            <div className="search-box">
                <Search size={18}/>
                <input
                type="text"
                placeholder="type something"
                />
            </div>

            <button 
            className="icon-button">
                <Bell size={20}/>
            </button>

            <div className="profile">
                <UserCircle size={30}/>
                <span>Akshay</span>
            </div>
        </div>
    </header>
)
}

export default Header;