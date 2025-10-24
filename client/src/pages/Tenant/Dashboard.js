import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Calendar, 
  MessageSquare, 
  User, 
  Home, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Star,
  MapPin,
  Wifi,
  Car,
  Shield,
  Bell,
  Settings,
  FileText,
  CreditCard,
  Phone,
  Mail
} from 'lucide-react';
import { bookingsAPI, complaintsAPI, tenantsAPI } from '../../utils/api';
import toast from 'react-hot-toast';

const TenantDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    profile: null,
    stats: {
      totalBookings: 0,
      activeBookings: 0,
      pendingBookings: 0,
      complaints: 0
    },
    recentActivity: [],
    notifications: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch profile data
      const profileRes = await tenantsAPI.getProfile();
      
      // Fetch bookings data
      const bookingsRes = await bookingsAPI.getMyBookings();
      const bookings = bookingsRes.data.bookings || [];
      
      // Fetch complaints data
      const complaintsRes = await complaintsAPI.getMyComplaints();
      const complaints = complaintsRes.data.complaints || [];

      setDashboardData({
        profile: profileRes.data,
        stats: {
          totalBookings: bookings.length,
          activeBookings: bookings.filter(b => b.status === 'approved').length,
          pendingBookings: bookings.filter(b => b.status === 'pending').length,
          complaints: complaints.length
        },
        recentActivity: [
          ...bookings.slice(0, 3).map(booking => ({
            type: 'booking',
            title: `Booking ${booking.status}`,
            description: `Room ${booking.rooms?.room_number} at ${booking.properties?.name}`,
            time: booking.created_at,
            status: booking.status
          })),
          ...complaints.slice(0, 2).map(complaint => ({
            type: 'complaint',
            title: `Complaint ${complaint.status}`,
            description: complaint.subject,
            time: complaint.created_at,
            status: complaint.status
          }))
        ].sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 5),
        notifications: [
          {
            id: 1,
            title: 'Welcome to TenantFlow!',
            message: 'Complete your profile to get started',
            type: 'info',
            time: new Date().toISOString()
          }
        ]
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back!</h1>
          <p className="text-gray-600">Here's what's happening with your bookings and activities</p>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 text-gray-400 hover:text-gray-600">
            <Bell className="h-5 w-5" />
          </button>
          <Link to="/tenant/profile" className="p-2 text-gray-400 hover:text-gray-600">
            <Settings className="h-5 w-5" />
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Bookings</p>
              <p className="text-2xl font-semibold text-gray-900">{dashboardData.stats.totalBookings}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Bookings</p>
              <p className="text-2xl font-semibold text-gray-900">{dashboardData.stats.activeBookings}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-semibold text-gray-900">{dashboardData.stats.pendingBookings}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <MessageSquare className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Complaints</p>
              <p className="text-2xl font-semibold text-gray-900">{dashboardData.stats.complaints}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
          <p className="text-gray-600">Common tasks and shortcuts</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link to="/tenant/search" className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Search className="h-5 w-5 mr-2 text-blue-600" />
              <span className="text-sm font-medium">Search Rooms</span>
            </Link>
            <Link to="/tenant/bookings" className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Calendar className="h-5 w-5 mr-2 text-green-600" />
              <span className="text-sm font-medium">My Bookings</span>
            </Link>
            <Link to="/tenant/complaints" className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <MessageSquare className="h-5 w-5 mr-2 text-orange-600" />
              <span className="text-sm font-medium">File Complaint</span>
            </Link>
            <Link to="/tenant/profile" className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <User className="h-5 w-5 mr-2 text-purple-600" />
              <span className="text-sm font-medium">My Profile</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Your Bookings */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Your Bookings</h2>
            <p className="text-gray-600">Recent booking activity</p>
          </div>
          <div className="p-6">
            <TenantBookingsPanel />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            <p className="text-gray-600">Your latest actions and updates</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {dashboardData.recentActivity.length > 0 ? (
                dashboardData.recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`p-2 rounded-full ${
                      activity.type === 'booking' ? 'bg-blue-100' : 'bg-orange-100'
                    }`}>
                      {activity.type === 'booking' ? (
                        <Calendar className="h-4 w-4 text-blue-600" />
                      ) : (
                        <MessageSquare className="h-4 w-4 text-orange-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-600">{activity.description}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(activity.time).toLocaleString()}
                      </p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      activity.status === 'approved' ? 'bg-green-100 text-green-800' :
                      activity.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      activity.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {activity.status}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No recent activity</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center">
            <Bell className="h-5 w-5 mr-2" />
            Notifications
          </h2>
          <p className="text-gray-600">Important updates and alerts</p>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {dashboardData.notifications.map((notification) => (
              <div key={notification.id} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                <div className="p-2 bg-blue-100 rounded-full">
                  <Bell className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                  <p className="text-sm text-gray-600">{notification.message}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(notification.time).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const TenantBookingsPanel = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await bookingsAPI.getMyBookings();
      setBookings(res.data.bookings || []);
    } catch (err) {
      console.error('Failed to fetch tenant bookings for dashboard:', err);
      toast.error('Failed to load your bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const cancelBooking = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      setLoading(true);
      const res = await bookingsAPI.cancelBooking(id);
      toast.success(res.data?.message || 'Booking cancelled');
      fetchBookings();
    } catch (err) {
      console.error('Cancel booking failed:', err);
      toast.error(err?.response?.data?.error || 'Cancel failed');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading your bookings...</p>;

  if (!bookings || bookings.length === 0) return <p className="text-gray-600">You have no bookings yet. Book a room to see it here.</p>;

  return (
    <div className="space-y-3">
      {bookings.map(b => (
        <div key={b.id} className="p-3 border rounded flex justify-between items-center">
          <div>
            <p className="font-medium">Room {b.rooms?.room_number} — {b.properties?.name}</p>
            <p className="text-sm text-gray-600">Move-in: {b.move_in_date ? new Date(b.move_in_date).toLocaleDateString() : '—'}</p>
            <p className="text-sm text-gray-600">Status: {b.status}</p>
          </div>
          <div className="flex gap-2">
            <Link to="/tenant/bookings" className="btn btn-outline">Manage</Link>
            {b.status !== 'cancelled' && b.status !== 'approved' && (
              <button className="btn btn-secondary" onClick={() => cancelBooking(b.id)}>Cancel</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TenantDashboard;
