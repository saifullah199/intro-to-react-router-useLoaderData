import React, { use } from 'react';

const UserDetails2 = ({userPromise}) => {

    const user  = use(userPromise);

    return (
        <div>
            <h2>Name:{user.name}</h2>
            <p> Phone:{user.phone}</p>
        </div>
    );
};

export default UserDetails2;