import React from 'react';
import PostCard from './PostCard';

// Mock Data for the feed
const posts = [
    {
        id: 1,
        author: { name: 'Asteroid destroyer', handle: 'johndoe', avatarUrl: 'https://i.pravatar.cc/44?u=1' },
        timestamp: '2 hours ago',
        tag: 'Academics',
        title: 'Tips for surviving CAT 2?',
        content: 'The Cat 2 is next week and I\'m feeling pretty overwhelmed. Professor mike hawk said it covers everything from loops to data structures. Has anyone taken this class before? What should I focus on studying? Any tips for the practical coding portion?',
        likes: 49,
    },
    {
        id: 2,
        author: { name: 'Event Organizer', handle: 'jane.events', avatarUrl: 'https://i.pravatar.cc/44?u=2' },
        timestamp: '5 hours ago',
        tag: 'Events',
        title: 'Volunteer for Riviera 2026!',
        content: 'We are looking for enthusiastic students to join our organizing committee for the upcoming Riviera festival. It\'s a great opportunity to gain experience and make new friends. DM me if you are interested!',
        likes: 120,
    },
    {
        id: 3,
        author: { name: 'Gamer Guy', handle: 'pro_gamer', avatarUrl: 'https://i.pravatar.cc/44?u=3' },
        timestamp: '1 day ago',
        tag: 'Gaming',
        title: 'Anyone up for Valorant tonight?',
        content: 'Looking for a 5-stack to play some competitive Valorant tonight around 10 PM. I am Diamond 2, preferably looking for players in Plat or above. Let\'s get some wins!',
        likes: 32,
    },
    // You can add more post objects here to make the feed longer
];

const Pagination = () => (
    <div className="flex items-center justify-center space-x-2 mt-8 pb-8">
        <span className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium">1</span>
        <button className="px-4 py-2 bg-white text-gray-700 rounded-md text-sm font-medium hover:bg-gray-100">2</button>
        <button className="px-4 py-2 bg-white text-gray-700 rounded-md text-sm font-medium hover:bg-gray-100">3</button>
        <button className="px-4 py-2 bg-white text-gray-700 rounded-md text-sm font-medium hover:bg-gray-100">4</button>
        <span className="text-gray-500">...</span>
        <button className="px-4 py-2 bg-white text-gray-700 rounded-md text-sm font-medium hover:bg-gray-100">end</button>
        <button className="px-4 py-2 bg-white text-gray-700 rounded-md text-sm font-medium hover:bg-gray-100">next page</button>
    </div>
);


const Feed = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">ALL POSTS</h2>
            {posts.map(post => (
                <PostCard key={post.id} post={post} />
            ))}
            <Pagination />
        </div>
    );
};

export default Feed;