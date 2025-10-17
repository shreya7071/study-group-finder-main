'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../utils/api';
import ProtectedRoute from '../../components/ProtectedRoute';

export default function Dashboard() {
    const [groups, setGroups] = useState([]);
    const [myGroups, setMyGroups] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);

    const { user, logout } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (user) {
            fetchGroups();
        }
    }, [user]);

    const fetchGroups = async () => {
        try {
            const [allGroupsRes, myGroupsRes] = await Promise.all([
                api.get('/groups'),
                api.get('/groups/user/my-groups')
            ]);

            setGroups(allGroupsRes.data);
            setMyGroups(myGroupsRes.data);
        } catch (error) {
            console.error('Error fetching groups:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (searchQuery) => {
        if (!searchQuery.trim()) {
            setSearchResults([]);
            setIsSearching(false);
            return;
        }

        setIsSearching(true);
        try {
            const response = await api.get(`/groups?search=${encodeURIComponent(searchQuery)}`);
            setSearchResults(response.data);
        } catch (error) {
            console.error('Error searching groups:', error);
            setSearchResults([]);
        } finally {
            setIsSearching(false);
        }
    };

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            handleSearch(searchTerm);
        }, 300);

        return () => clearTimeout(timeoutId);
    }, [searchTerm]);

    const handleSearchInputChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleJoinGroup = async (groupId) => {
        try {
            await api.post(`/groups/${groupId}/join`);
            fetchGroups(); // Refresh groups
        } catch (error) {
            console.error('Error joining group:', error);
            alert(error.response?.data?.message || 'Failed to join group');
        }
    };

    const handleLeaveGroup = async (groupId) => {
        try {
            await api.post(`/groups/${groupId}/leave`);
            fetchGroups(); // Refresh groups
        } catch (error) {
            console.error('Error leaving group:', error);
            alert(error.response?.data?.message || 'Failed to leave group');
        }
    };

    const isMember = (group) => {
        return user && user.id && group.members && group.members.some(member => member._id === user.id);
    };

    const isCreator = (group) => {
        return user && user.id && group.createBy && group.createBy._id === user.id;
    };

    return (
        <ProtectedRoute>
            {loading ? (
                <div className="min-h-screen flex items-center justify-center">
                    <div className="text-lg">Loading...</div>
                </div>
            ) : (
                <div className="min-h-screen bg-gray-50">
                    {/* Header */}
                    <header className="bg-white shadow">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="flex justify-between items-center py-6">
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900">Study Group Finder</h1>
                                    <p className="text-gray-600">Welcome back, {user?.firstname}!</p>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <Link
                                        href="/create-group"
                                        className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                                    >
                                        Create Group
                                    </Link>
                                    <button
                                        onClick={logout}
                                        className="text-gray-600 hover:text-gray-900"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </div>

                            {/* Search Bar */}
                            <div className="pb-6">
                                <div className="relative max-w-md mx-auto">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Search groups by subject (e.g., Hindi, Math, Science)..."
                                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                        value={searchTerm}
                                        onChange={handleSearchInputChange}
                                    />
                                    {isSearching && (
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600"></div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Main Content */}
                    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        {/* Tabs */}
                        <div className="border-b border-gray-200 mb-8">
                            <nav className="-mb-px flex space-x-8">
                                <button
                                    onClick={() => setActiveTab('all')}
                                    className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'all'
                                        ? 'border-indigo-500 text-indigo-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }`}
                                >
                                    All Groups
                                </button>
                                <button
                                    onClick={() => setActiveTab('my')}
                                    className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'my'
                                        ? 'border-indigo-500 text-indigo-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }`}
                                >
                                    My Groups
                                </button>
                            </nav>
                        </div>

                        {/* Search Results */}
                        {searchTerm && (
                            <div className="mb-6">
                                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                                    Search Results for "{searchTerm}"
                                    {searchResults.length > 0 && (
                                        <span className="text-sm font-normal text-gray-500 ml-2">
                                            ({searchResults.length} group{searchResults.length !== 1 ? 's' : ''} found)
                                        </span>
                                    )}
                                </h2>
                                {searchResults.length === 0 && !isSearching && (
                                    <p className="text-gray-500">No groups found for "{searchTerm}". Try a different search term.</p>
                                )}
                            </div>
                        )}

                        {/* Groups Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {(searchTerm ? searchResults : (activeTab === 'all' ? groups : myGroups)).filter(group => group && group._id).map((group) => (
                                <div key={group._id} className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => router.push(`/group/${group._id}`)}>
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-lg font-semibold text-gray-900">{group.subject}</h3>
                                        <span className={`px-2 py-1 text-xs rounded-full ${group.groupType === 'public'
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {group.groupType}
                                        </span>
                                    </div>

                                    <p className="text-gray-600 mb-4">{group.description}</p>

                                    <div className="mb-4">
                                        <p className="text-sm text-gray-500">
                                            Created by: {group.createBy ? `${group.createBy.firstname} ${group.createBy.lastname}` : 'Unknown'}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            Members: {group.members ? group.members.length : 0}
                                        </p>
                                    </div>

                                    <div className="flex space-x-2">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                router.push(`/group/${group._id}`);
                                            }}
                                            className="bg-gray-600 text-white px-3 py-2 rounded-md hover:bg-gray-700 text-sm"
                                        >
                                            View Details
                                        </button>
                                        {isCreator(group) ? (
                                            <span className="text-sm text-indigo-600 font-medium flex-1 text-center">You created this group</span>
                                        ) : isMember(group) ? (
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleLeaveGroup(group._id);
                                                }}
                                                className="flex-1 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 text-sm"
                                            >
                                                Leave Group
                                            </button>
                                        ) : (
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleJoinGroup(group._id);
                                                }}
                                                className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 text-sm"
                                            >
                                                Join Group
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {!searchTerm && activeTab === 'all' && groups.length === 0 && (
                            <div className="text-center py-12">
                                <p className="text-gray-500 text-lg">No groups found. Be the first to create one!</p>
                                <Link
                                    href="/create-group"
                                    className="mt-4 inline-block bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700"
                                >
                                    Create Group
                                </Link>
                            </div>
                        )}

                        {!searchTerm && activeTab === 'my' && myGroups.length === 0 && (
                            <div className="text-center py-12">
                                <p className="text-gray-500 text-lg">You haven&apos;t joined any groups yet.</p>
                                <Link
                                    href="/dashboard"
                                    className="mt-4 inline-block bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700"
                                >
                                    Browse Groups
                                </Link>
                            </div>
                        )}
                    </main>
                </div>
            )}
        </ProtectedRoute>
    );
}
