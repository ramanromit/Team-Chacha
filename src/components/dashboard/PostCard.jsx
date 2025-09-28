import React from 'react';

// SVG Icons
const ThumbsUpIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12-5-7-2-2 2 2-5-7-2 5-2-5-7-2 5-7-2-5-7-2 5V10z"></path><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 10v11"></path></svg>;
const ThumbsDownIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm-3-4v3"></path></svg>;
const CommentIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>;

const PostCard = ({ post }) => {
    return (
        <div className="bg-white p-5 rounded-lg shadow border border-gray-200">
            <div className="flex items-start space-x-4">
                <img src={post.author.avatarUrl} alt={post.author.name} className="w-11 h-11 rounded-full"/>
                <div className="flex-1">
                    <div className="flex items-center space-x-2">
                        <p className="font-bold text-gray-800">{post.author.name}</p>
                        <p className="text-sm text-gray-500">@{post.author.handle} · {post.timestamp}</p>
                    </div>
                    {post.tag && (
                        <span className="mt-1 inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-1 rounded-full">{post.tag}</span>
                    )}

                    <h3 className="text-xl font-bold text-gray-900 mt-2">{post.title}</h3>
                    <p className="text-gray-600 mt-1">{post.content}</p>

                    <div className="flex items-center space-x-6 mt-4 text-gray-500">
                        <button className="flex items-center space-x-2 hover:text-green-500 transition-colors">
                            <ThumbsUpIcon />
                            <span className="text-sm font-medium">{post.likes}</span>
                        </button>
                        <button className="flex items-center space-x-2 hover:text-red-500 transition-colors">
                            <ThumbsDownIcon />
                        </button>
                        <button className="flex items-center space-x-2 ml-auto hover:text-indigo-500 transition-colors">
                            <CommentIcon />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PostCard;