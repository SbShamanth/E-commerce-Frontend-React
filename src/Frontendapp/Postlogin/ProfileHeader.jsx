import { useSelector } from "react-redux";


const ProfileHeader=()=>{

const loginData = useSelector((state) => state.login.loginData);
console.log("loginData:", loginData);

return (
<div>

<p>
Last Login:{" "}
{loginData?.lastLogin? 
new Date(loginData.lastLogin).toLocaleString()
: "N/A"}
</p>

</div>
    )
}

export default ProfileHeader;