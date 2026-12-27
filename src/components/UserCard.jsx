import React from 'react'

const UserCard = ({ user }) => {
    const { firstName, lastName, photoUrl, age, gender, about } = user;
    return (
        <div className="card bg-base-300 mx-auto w-96 shadow-xl">
            <figure className="px-5 pt-5">
                <img
                    src={photoUrl || null}
                    alt="photo"
                    className="h-64 w-full rounded-xl object-cover" />
            </figure>
            <div className="card-body items-center text-center">
                <h2 className="card-title">{firstName + " " + lastName}</h2>
                {age && gender && <p>{age + " , " + gender}</p>}
                <p>{about}</p>
                <div className="card-actions justify-center my-4">
                    <button className="btn btn-secondary">Ignore</button>
                    <button className="btn btn-primary">Interested</button>
                </div>
            </div>
        </div>
    )
}

export default UserCard
