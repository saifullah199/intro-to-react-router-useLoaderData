import { use } from "react";


const Users2 = ({usersPromise}) => {
    const users = use(usersPromise);
    console.log("users 2 data loading",users);
    return (
        <div>
            <h4> This is users2</h4>
        </div>
    );
};

export default Users2;