'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../contexts/AuthContext';
import api from '../../../utils/api';
import ProtectedRoute from '../../../components/ProtectedRoute';

export default function GroupDetail() {
    const [group, setGroup] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [actionLoading, setActionLoading] = useState(false);

    const { user } = useAuth();
    const router = useRouter();
    const params = useParams();

    useEffect(() => {
        if (user && params.id) {
            fetchGroup();
        }
    }, [user, params.id]);

    const fetchGroup = async () => {
        try {
            const response = await api.get(`/groups/${params.id}`);
            setGroup(response.data);
        } catch (error) {
            console.error('Error fetching group:', error);
            setError('Group not found or you do not have access to it.');
        } finally {
            setLoading(false);
        }
    };

    const handleJoinGroup = async () => {
        setActionLoading(true);
        try {
            await api.post(`/groups/${params.id}/join`);
            fetchGroup(); // Refresh group data
        } catch (error) {
            console.error('Error joining group:', error);
            alert(error.response?.data?.message || 'Failed to join group');
        } finally {
            setActionLoading(false);
        }
    };

    const handleLeaveGroup = async () => {
        setActionLoading(true);
        try {
            await api.post(`/groups/${params.id}/leave`);
            fetchGroup(); // Refresh group data
        } catch (error) {
            console.error('Error leaving group:', error);
            alert(error.response?.data?.message || 'Failed to leave group');
        } finally {
            setActionLoading(false);
        }
    };

    const isMember = () => {
        return user && user.id && group && group.members && group.members.some(member => member._id === user.id);
    };

    const isCreator = () => {
        return user && user.id && group && group.createBy && group.createBy._id === user.id;
    };

    if (loading) {
        return (
            <ProtectedRoute>
                <div className="min-h-screen flex items-center justify-center">
                    <div className="text-lg">Loading...</div>
                </div>
            </ProtectedRoute>
        );
    }

    if (error || !group) {
        return (
            <ProtectedRoute>
                <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 mb-4">Group Not Found</h1>
                        <p className="text-gray-600 mb-6">{error}</p>
                        <Link
                            href="/dashboard"
                            className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700"
                        >
                            Back to Dashboard
                        </Link>
                    </div>
                </div>
            </ProtectedRoute>
        );
    }

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <header className="bg-white shadow">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center py-6">
                            <div className="flex items-center space-x-4">
                                <button
                                    onClick={() => router.back()}
                                    className="text-gray-600 hover:text-gray-900"
                                >
                                    ← Back
                                </button>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900">{group.subject}</h1>
                                    <p className="text-gray-600">Study Group Details</p>
                                </div>
                            </div>
                            <Link
                                href="/dashboard"
                                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                            >
                                Dashboard
                            </Link>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="bg-white rounded-lg shadow-md p-8">
                        {/* Group Header */}
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">{group.subject}</h2>
                                <div className="flex items-center space-x-4 text-sm text-gray-500">
                                    <span className={`px-2 py-1 rounded-full ${group.groupType === 'public'
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                        {group.groupType}
                                    </span>
                                    <span>{group.members ? group.members.length : 0} members</span>
                                    <span>Created {new Date(group.createdAt).toLocaleDateString()}</span>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mb-8">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                            <p className="text-gray-700 leading-relaxed">{group.description}</p>
                        </div>

                        {/* Creator Info */}
                        <div className="mb-8">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Group Creator</h3>
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                                    <span className="text-indigo-600 font-semibold">
                                        {group.createBy ? group.createBy.firstname.charAt(0) : '?'}
                                    </span>
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">
                                        {group.createBy ? `${group.createBy.firstname} ${group.createBy.lastname}` : 'Unknown'}
                                    </p>
                                    <p className="text-sm text-gray-500">@{group.createBy ? group.createBy.username : 'unknown'}</p>
                                </div>
                            </div>
                        </div>

                        {/* Members */}
                        <div className="mb-8">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                Members ({group.members ? group.members.length : 0})
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {group.members && group.members.map((member) => (
                                    <div key={member._id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                        <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                                            <span className="text-indigo-600 font-semibold text-sm">
                                                {member.firstname.charAt(0)}
                                            </span>
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900 text-sm">
                                                {member.firstname} {member.lastname}
                                            </p>
                                            <p className="text-xs text-gray-500">@{member.username}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="border-t pt-6">
                            {isCreator() ? (
                                <div className="text-center">
                                    <span className="text-indigo-600 font-medium">
                                        You created this group
                                    </span>
                                </div>
                            ) : isMember() ? (
                                <div className="text-center">
                                    <button
                                        onClick={handleLeaveGroup}
                                        disabled={actionLoading}
                                        className="bg-red-600 text-white px-8 py-3 rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {actionLoading ? 'Leaving...' : 'Leave Group'}
                                    </button>
                                </div>
                            ) : (
                                <div className="text-center">
                                    <button
                                        onClick={handleJoinGroup}
                                        disabled={actionLoading}
                                        className="bg-indigo-600 text-white px-8 py-3 rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {actionLoading ? 'Joining...' : 'Join Group'}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </ProtectedRoute>
    );
}
