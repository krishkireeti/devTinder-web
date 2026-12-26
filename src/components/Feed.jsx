import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constants.js';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { addFeed } from '../utils/feedSlice.js';
import UserCard from './UserCard.jsx';

const Feed = () => {
    const feed = useSelector((state) => state.feed);
    const dispatch = useDispatch();

    const getFeed = async () => {
        if (feed) return;
        try {
            const res = await axios.get(BASE_URL + "/feed", { withCredentials: true });
            dispatch(addFeed(res?.data?.data));
        }
        catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        getFeed()
    }, []);

    return (
        feed && (
            <div className="flex justify-center my-10">
                <UserCard user={feed[0]} />
            </div>
        )
    )
}

export default Feed
