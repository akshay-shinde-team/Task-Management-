import Sidebar from "./Sidebar";
import Header from "./Header";

import { Outlet } from "react-router-dom";


function Mainlayout(){
return(
    <div className="app-layout">
        <Sidebar/>
        <div className="main-section">
            <Header/>

            <main className="page-layout">
                <Outlet/>
            </main>
        </div>
    </div>
);
}

export default Mainlayout;
