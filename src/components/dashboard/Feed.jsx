import React, { useState, useEffect } from 'react';
import PostCard from './PostCard';
import { db } from '../../firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
// We'll create this component next
import CreatePost from './CreatePost';

const Feed = () => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const q = query(collection(db, "posts"), orderBy("timestamp", "desc"));
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const postsData = [];
            querySnapshot.forEach((doc) => {
                postsData.push({ ...doc.data(), id: doc.id });
            });
            setPosts(postsData);
        });

        return () => unsubscribe();
    }, []);

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">ALL POSTS</h2>
            <CreatePost /> {/* Add the create post component here */}
            {posts.map(post => (
                <PostCard key={post.id} post={post} />
            ))}
            {/* Pagination would require more complex logic, so we'll hide it for now */}
        </div>
    );
};

export default Feed;