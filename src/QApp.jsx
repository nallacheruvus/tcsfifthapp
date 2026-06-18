import { Link, Outlet, Route, Routes } from "react-router-dom";


function AdminProfile(props) {
    return <h1 className="alert alert-danger">
        Admin profile child page loaded....!
    </h1>
}

function AdminSettings(props) {
    return <h1 className="alert alert-info">
        Admin settings child page loaded....!
    </h1>
}

function AdminDashboard(props) {
    return <>
        <div style={{ padding: '30px', border: '2px solid black' }}>
            <h1 className="alert alert-success">Dashboard Page Layout</h1>
            <p>Admin Header Always Visible </p>

            <nav className="navbar navbar-expand-lg navbar-light bg-dark">
                <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div className="navbar-nav">
                        <Link to="profile">Admin profile</Link>&nbsp;|&nbsp;
                        <Link to="settings">Admin settings</Link>
                    </div>
                </div>
            </nav>
            <br/><hr style={{backgroundColor:'red'}}/><br/>
            <Outlet />
            <br/><hr style={{backgroundColor:'red'}}/><br/>
        </div>
    </>
}

function QApp(props) {
    return <>
        <Routes>
            <Route path="/" element={<AdminDashboard />}>
                <Route path="profile" element={<AdminProfile />} />
                <Route path="settings" element={<AdminSettings />} />
            </Route>
            </Routes>
    </>
}

export default QApp;