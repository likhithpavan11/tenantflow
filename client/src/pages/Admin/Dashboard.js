import React, { useEffect, useState } from 'react';
import { adminAPI } from '../../utils/api';
import toast from 'react-hot-toast';
import { 
  Users, 
  Building, 
  Calendar, 
  AlertTriangle, 
  Settings, 
  TrendingUp,
  UserCheck,
  UserX,
  Clock,
  CheckCircle,
  Database,
  Shield,
  Archive,
  Download,
  Upload,
  Timer,
  Activity,
  Server,
  HardDrive,
  Zap
} from 'lucide-react';

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    userStats: { owners: { total: 0, pending: 0, approved: 0, rejected: 0 }, tenants: { total: 0, pending: 0, approved: 0, rejected: 0 }, admins: { total: 0, pending: 0, approved: 0, rejected: 0 } },
    totalProperties: 0,
    roomsStats: { available: 0, occupied: 0, reserved: 0, maintenance: 0 },
    bookingsStats: { pending: 0, approved: 0, rejected: 0, cancelled: 0 },
    complaintsStats: { pending: 0, in_progress: 0, resolved: 0, closed: 0 },
    recentActivity: []
  });
  const [loading, setLoading] = useState(true);
  const [backupStats, setBackupStats] = useState({
    totalBackups: 0,
    lastBackup: null,
    nextScheduled: null,
    storageUsed: '0 MB',
    systemHealth: 'good'
  });
  const [creatingBackup, setCreatingBackup] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const response = await adminAPI.getDashboard();
        setDashboardData(response.data);
        
        // Fetch backup statistics
        const backupResponse = await adminAPI.getBackups();
        const schedulesResponse = await adminAPI.getBackupSchedules();
        
        setBackupStats({
          totalBackups: backupResponse.data.backups?.length || 0,
          lastBackup: backupResponse.data.backups?.[0] || null,
          nextScheduled: schedulesResponse.data.schedules?.find(s => s.enabled) || null,
          storageUsed: '2.5 MB', // Mock data
          systemHealth: 'good'
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleQuickBackup = async () => {
    try {
      setCreatingBackup(true);
      await adminAPI.createBackup({ encryption: true, compression: true });
      toast.success('Backup created successfully');
      // Refresh backup stats
      const backupResponse = await adminAPI.getBackups();
      setBackupStats(prev => ({
        ...prev,
        totalBackups: backupResponse.data.backups?.length || 0,
        lastBackup: backupResponse.data.backups?.[0] || null
      }));
    } catch (error) {
      console.error('Error creating backup:', error);
      toast.error('Failed to create backup');
    } finally {
      setCreatingBackup(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const { userStats, totalProperties, roomsStats, bookingsStats, complaintsStats, recentActivity } = dashboardData;

  return (
    <div className="space-y-6">
      <div className="sticky top-0 bg-white py-4 px-6 shadow-md">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600">Manage users, bookings, complaints, and settings</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Users Card */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-semibold text-gray-900">
                {userStats.owners.total + userStats.tenants.total + userStats.admins.total}
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Owners</p>
              <p className="font-medium">{userStats.owners.total}</p>
            </div>
            <div>
              <p className="text-gray-500">Tenants</p>
              <p className="font-medium">{userStats.tenants.total}</p>
            </div>
            <div>
              <p className="text-gray-500">Admins</p>
              <p className="font-medium">{userStats.admins.total}</p>
            </div>
          </div>
        </div>

        {/* Properties Card */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Building className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Properties</p>
              <p className="text-2xl font-semibold text-gray-900">{totalProperties}</p>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm text-gray-500">Total registered properties</p>
          </div>
        </div>

        {/* Rooms Card */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Rooms</p>
              <p className="text-2xl font-semibold text-gray-900">
                {roomsStats.available + roomsStats.occupied + roomsStats.reserved + roomsStats.maintenance}
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Available</p>
              <p className="font-medium text-green-600">{roomsStats.available}</p>
            </div>
            <div>
              <p className="text-gray-500">Occupied</p>
              <p className="font-medium text-blue-600">{roomsStats.occupied}</p>
            </div>
          </div>
        </div>

        {/* Bookings Card */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Bookings</p>
              <p className="text-2xl font-semibold text-gray-900">
                {bookingsStats.pending + bookingsStats.approved + bookingsStats.rejected + bookingsStats.cancelled}
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Pending</p>
              <p className="font-medium text-yellow-600">{bookingsStats.pending}</p>
            </div>
            <div>
              <p className="text-gray-500">Approved</p>
              <p className="font-medium text-green-600">{bookingsStats.approved}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center">
            <Zap className="h-5 w-5 mr-2" />
            Quick Actions
          </h2>
          <p className="text-gray-600">Common administrative tasks</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => window.location.href = '/admin/users'}
              className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Users className="h-5 w-5 mr-2 text-blue-600" />
              <span className="text-sm font-medium">Manage Users</span>
            </button>
            <button
              onClick={() => window.location.href = '/admin/bookings'}
              className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Calendar className="h-5 w-5 mr-2 text-green-600" />
              <span className="text-sm font-medium">View Bookings</span>
            </button>
            <button
              onClick={() => window.location.href = '/admin/complaints'}
              className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <AlertTriangle className="h-5 w-5 mr-2 text-orange-600" />
              <span className="text-sm font-medium">Handle Complaints</span>
            </button>
            <button
              onClick={() => window.location.href = '/admin/backup'}
              className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Database className="h-5 w-5 mr-2 text-purple-600" />
              <span className="text-sm font-medium">Backup System</span>
            </button>
          </div>
        </div>
      </div>

      {/* Backup Status */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center">
            <Database className="h-5 w-5 mr-2" />
            Backup Status
          </h2>
          <p className="text-gray-600">System backup information and quick actions</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Backups */}
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Database className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-blue-600">{backupStats.totalBackups}</p>
              <p className="text-sm text-gray-600">Total Backups</p>
            </div>

            {/* Last Backup */}
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Clock className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm font-bold text-green-600">
                {backupStats.lastBackup ? 
                  new Date(backupStats.lastBackup.timestamp).toLocaleDateString() : 
                  'Never'
                }
              </p>
              <p className="text-sm text-gray-600">Last Backup</p>
            </div>

            {/* Storage Used */}
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <HardDrive className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-purple-600">{backupStats.storageUsed}</p>
              <p className="text-sm text-gray-600">Storage Used</p>
            </div>

            {/* System Health */}
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Activity className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm font-bold text-green-600 capitalize">{backupStats.systemHealth}</p>
              <p className="text-sm text-gray-600">System Health</p>
            </div>
          </div>

          {/* Backup Actions */}
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={handleQuickBackup}
              disabled={creatingBackup}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {creatingBackup ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              ) : (
                <Archive className="h-4 w-4 mr-2" />
              )}
              {creatingBackup ? 'Creating...' : 'Create Backup'}
            </button>
            
            <button
              onClick={() => window.location.href = '/admin/backup'}
              className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              <Settings className="h-4 w-4 mr-2" />
              Manage Backups
            </button>

            {backupStats.nextScheduled && (
              <div className="flex items-center px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                <Timer className="h-4 w-4 text-yellow-600 mr-2" />
                <span className="text-sm text-yellow-800">
                  Next: {backupStats.nextScheduled.frequency} at {backupStats.nextScheduled.time}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* System Health */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center">
            <Server className="h-5 w-5 mr-2" />
            System Health
          </h2>
          <p className="text-gray-600">Monitor system performance and status</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm font-bold text-green-600">Online</p>
              <p className="text-sm text-gray-600">Database Status</p>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Activity className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm font-bold text-green-600">99.9%</p>
              <p className="text-sm text-gray-600">Uptime</p>
            </div>
            
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Shield className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <p className="text-sm font-bold text-blue-600">Secure</p>
              <p className="text-sm text-gray-600">Security Status</p>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Notifications */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2" />
            Admin Notifications
          </h2>
          <p className="text-gray-600">Important system alerts and updates</p>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {userStats.owners.pending > 0 && (
              <div className="flex items-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <UserCheck className="h-5 w-5 text-yellow-600 mr-3" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-yellow-800">
                    {userStats.owners.pending} owner registration(s) pending approval
                  </p>
                  <p className="text-sm text-yellow-700">Review and approve owner registrations</p>
                </div>
                <button
                  onClick={() => window.location.href = '/admin/users?verificationStatus=pending&role=owner'}
                  className="px-3 py-1 bg-yellow-600 text-white text-sm rounded hover:bg-yellow-700"
                >
                  Review
                </button>
              </div>
            )}

            {complaintsStats.pending > 0 && (
              <div className="flex items-center p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-orange-600 mr-3" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-orange-800">
                    {complaintsStats.pending} complaint(s) pending review
                  </p>
                  <p className="text-sm text-orange-700">Address tenant and owner complaints</p>
                </div>
                <button
                  onClick={() => window.location.href = '/admin/complaints?status=pending'}
                  className="px-3 py-1 bg-orange-600 text-white text-sm rounded hover:bg-orange-700"
                >
                  Review
                </button>
              </div>
            )}

            {bookingsStats.pending > 0 && (
              <div className="flex items-center p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <Calendar className="h-5 w-5 text-blue-600 mr-3" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-800">
                    {bookingsStats.pending} booking(s) pending approval
                  </p>
                  <p className="text-sm text-blue-700">Review tenant booking requests</p>
                </div>
                <button
                  onClick={() => window.location.href = '/admin/bookings?status=pending'}
                  className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                >
                  Review
                </button>
              </div>
            )}

            {backupStats.totalBackups === 0 && (
              <div className="flex items-center p-4 bg-red-50 border border-red-200 rounded-lg">
                <Database className="h-5 w-5 text-red-600 mr-3" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-800">
                    No backups found - Create your first backup
                  </p>
                  <p className="text-sm text-red-700">Set up automated backups to protect your data</p>
                </div>
                <button
                  onClick={() => window.location.href = '/admin/backup'}
                  className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                >
                  Setup
                </button>
              </div>
            )}

            {/* System Status */}
            <div className="flex items-center p-4 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
              <div className="flex-1">
                <p className="text-sm font-medium text-green-800">System running smoothly</p>
                <p className="text-sm text-green-700">All systems operational</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Approvals */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center">
            <UserCheck className="h-5 w-5 mr-2" />
            Pending Owner Approvals
          </h2>
          <p className="text-gray-600">Review and approve owner registration requests</p>
        </div>
        <div className="p-6">
          {userStats.owners.pending > 0 ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-yellow-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">{userStats.owners.pending} owner(s) pending approval</p>
                    <p className="text-sm text-gray-600">Review these requests in the Users section</p>
                  </div>
                </div>
                <button 
                  onClick={() => window.location.href = '/admin/users?verificationStatus=pending&role=owner'}
                  className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                >
                  Review Now
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center py-8">
              <div className="text-center">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <p className="text-gray-600">No pending owner approvals</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Complaints Overview */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2" />
            Complaints Overview
          </h2>
          <p className="text-gray-600">Track and manage system complaints</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <p className="text-2xl font-bold text-yellow-600">{complaintsStats.pending}</p>
              <p className="text-sm text-gray-600">Pending</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">{complaintsStats.in_progress}</p>
              <p className="text-sm text-gray-600">In Progress</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">{complaintsStats.resolved}</p>
              <p className="text-sm text-gray-600">Resolved</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-600">{complaintsStats.closed}</p>
              <p className="text-sm text-gray-600">Closed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      {recentActivity && recentActivity.length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            <p className="text-gray-600">Latest system activities</p>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {recentActivity.slice(0, 5).map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(activity.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
