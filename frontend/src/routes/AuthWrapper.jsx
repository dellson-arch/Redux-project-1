import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"

const AuthWrapper = (props) => {
    const {user,loading} = useSelector((state)=>state.usersReducer)
      if (loading) return <p className="text-white">Loading user...</p>;
  return user? props.children : <Navigate to="/login"/>
}

export default AuthWrapper
