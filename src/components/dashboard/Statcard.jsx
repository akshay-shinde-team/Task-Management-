function Statcard({title, value, icon:Icon, color}){

    return(
        <div className="stat-card">
            <div className="stat-info">
                <p>{title}</p>
                <h2>{value}</h2>
            </div>


            <div className="stat-icon"
            style={{backgroundColor:color}}
            >

                <Icon size={22} color="white"/>

            </div>
        </div>
    );
}
export default Statcard;