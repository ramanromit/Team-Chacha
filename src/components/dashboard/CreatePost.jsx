// Create this new file to allow users to create posts.

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const CreatePost = () => {
    const { currentUser } = useAuth();
    const [content, setContent] = useState('');
    const [error, setError] = useState('');

    const handlePost = async (e) => {
        e.preventDefault();
        if (!content.trim()) {
            setError("Post cannot be empty.");
            return;
        }

        try {
            await addDoc(collection(db, "posts"), {
                author: {
                    name: currentUser.displayName || "Anonymous User",
                    uid: currentUser.uid,
                    avatarUrl: currentUser.photoURL || `https://i.pravatar.cc/44?u=${currentUser.uid}`
                },
                content: content,
                likes: 0,
                timestamp: serverTimestamp()
            });
            setContent('');
        } catch (err) {
            setError("Failed to create post. Please try again.");
        }
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
            <form onSubmit={handlePost}>
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="What's on your mind?"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    rows="3"
                ></textarea>
                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                <div className="flex justify-end mt-2">
                    <button type="submit" className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700">
                        Post
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreatePost;