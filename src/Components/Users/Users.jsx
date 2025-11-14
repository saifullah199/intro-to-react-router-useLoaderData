import { useLoaderData } from "react-router";
import User from "../User/User";


const Users = () => {

    const users = useLoaderData();
    // console.log(users)
    return (
        <div>
            <h3>This is users</h3>
            <div>
                {
                    users.map(user => <User 
                        key={user.id} 
                        user={user}></User>)
                }
            </div>
        </div>
    );
};

export default Users;