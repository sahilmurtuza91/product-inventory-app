import { Navigate, Outlet} from 'react-router-dom'
import { useSelector } from 'react-redux'

function ProtectedRoute() {
    const isLoggedIn = useSelector((state)=> state.user.isAuthenticated);

    if(!isLoggedIn){
        return <Navigate to="/" replace />;
    }
    
    return <Outlet />
}

export default ProtectedRoute