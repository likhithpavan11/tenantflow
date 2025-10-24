import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  Calendar, 
  MessageSquare, 
  Users, 
  Plus,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  DollarSign,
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
  Mail,
  Activity,
  BarChart3,
  PieChart,
  Target,
  Zap,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload
} from 'lucide-react';
import { ownersAPI, bookingsAPI, complaintsAPI } from '../../utils/api';
import toast from 'react-hot-toast';

const OwnerDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await ownersAPI.getDashboard();
      setDashboardData(response.data);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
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

  const stats = dashboardData?.stats || {};
  const recentNotifications = dashboardData?.recentNotifications || [];
  const analytics = dashboardData?.analytics || {
    revenue: { monthly: 0, yearly: 0, growth: 0 },
    occupancy: { rate: 0, trend: 'up' },
    ratings: { average: 0, total: 0 },
    performance: { bookings: 0, complaints: 0, responseTime: 0 }
  };

  const StatCard = ({ title, value, icon: Icon, color, trend }) => (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900">{value}</p>
          {trend && (
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              {trend}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );

  const QuickActionCard = ({ title, description, icon: Icon, href, color }) => (
    <Link to={href} className="card hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
    </Link>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening with your properties.</p>
        </div>
        <Link
          to="/owner/properties"
          className="btn btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Property</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Properties"
          value={stats.propertiesCount || 0}
          icon={Building2}
          color="bg-blue-500"
        />
        <StatCard
          title="Available Rooms"
          value={stats.roomsStats?.available || 0}
          icon={CheckCircle}
          color="bg-green-500"
        />
        <StatCard
          title="Pending Bookings"
          value={stats.pendingBookings || 0}
          icon={Clock}
          color="bg-yellow-500"
        />
        <StatCard
          title="Open Complaints"
          value={stats.pendingComplaints || 0}
          icon={AlertCircle}
          color="bg-red-500"
        />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <QuickActionCard
            title="Manage Properties"
            description="Add new properties and manage existing ones"
            icon={Building2}
            href="/owner/properties"
            color="bg-blue-500"
          />
          <QuickActionCard
            title="Review Bookings"
            description="Approve or reject booking requests"
            icon={Calendar}
            href="/owner/bookings"
            color="bg-green-500"
          />
          <QuickActionCard
            title="Handle Complaints"
            description="Respond to tenant complaints"
            icon={MessageSquare}
            href="/owner/complaints"
            color="bg-orange-500"
          />
          <QuickActionCard
            title="Manage Tenants"
            description="View and manage tenant information"
            icon={Users}
            href="/owner/tenants"
            color="bg-purple-500"
          />
        </div>
      </div>

      {/* Recent Notifications */}
      {recentNotifications.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Notifications</h2>
          <div className="card">
            <div className="space-y-3">
              {recentNotifications.map((notification) => (
                <div key={notification.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0">
                    <div className="h-2 w-2 bg-blue-500 rounded-full mt-2"></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                    <p className="text-sm text-gray-600">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(notification.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Room Status Overview */}
      {stats.roomsStats && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Room Status Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="card text-center">
              <div className="text-2xl font-bold text-green-600">{stats.roomsStats.available || 0}</div>
              <div className="text-sm text-gray-600">Available</div>
            </div>
            <div className="card text-center">
              <div className="text-2xl font-bold text-red-600">{stats.roomsStats.occupied || 0}</div>
              <div className="text-sm text-gray-600">Occupied</div>
            </div>
            <div className="card text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.roomsStats.reserved || 0}</div>
              <div className="text-sm text-gray-600">Reserved</div>
            </div>
            <div className="card text-center">
              <div className="text-2xl font-bold text-gray-600">{stats.roomsStats.maintenance || 0}</div>
              <div className="text-sm text-gray-600">Maintenance</div>
            </div>
          </div>
        </div>
      )}

      {/* Analytics & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Analytics */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <DollarSign className="h-5 w-5 mr-2" />
              Revenue Analytics
            </h2>
            <p className="text-gray-600">Financial performance overview</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">₹{analytics.revenue.monthly.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-green-600 flex items-center">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +{analytics.revenue.growth}%
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Yearly Revenue</p>
                  <p className="text-xl font-semibold text-gray-900">₹{analytics.revenue.yearly.toLocaleString()}</p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Occupancy Rate</span>
                  <span className="text-sm font-bold text-blue-600">{analytics.occupancy.rate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${analytics.occupancy.rate}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Performance Metrics
            </h2>
            <p className="text-gray-600">Key performance indicators</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Booking Success Rate</p>
                    <p className="text-xs text-gray-600">Last 30 days</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-green-600">94%</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-blue-600 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Avg Response Time</p>
                    <p className="text-xs text-gray-600">To tenant inquiries</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-blue-600">2.4h</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-purple-600 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Average Rating</p>
                    <p className="text-xs text-gray-600">From tenants</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-purple-600">{analytics.ratings.average}/5</span>
              </div>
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
          <p className="text-gray-600">Common tasks and shortcuts</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link to="/owner/properties" className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Building2 className="h-5 w-5 mr-2 text-blue-600" />
              <span className="text-sm font-medium">Manage Properties</span>
            </Link>
            <Link to="/owner/bookings" className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Calendar className="h-5 w-5 mr-2 text-green-600" />
              <span className="text-sm font-medium">View Bookings</span>
            </Link>
            <Link to="/owner/tenants" className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Users className="h-5 w-5 mr-2 text-purple-600" />
              <span className="text-sm font-medium">Manage Tenants</span>
            </Link>
            <Link to="/owner/complaints" className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <MessageSquare className="h-5 w-5 mr-2 text-orange-600" />
              <span className="text-sm font-medium">Handle Complaints</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Activity & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Activity className="h-5 w-5 mr-2" />
              Recent Activity
            </h2>
            <p className="text-gray-600">Latest system activities</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-green-100 rounded-full">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">New booking approved</p>
                  <p className="text-sm text-gray-600">Room 101 at Property A</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-blue-100 rounded-full">
                  <Building2 className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Property updated</p>
                  <p className="text-sm text-gray-600">Property B amenities updated</p>
                  <p className="text-xs text-gray-500">4 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-orange-100 rounded-full">
                  <MessageSquare className="h-4 w-4 text-orange-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">New complaint received</p>
                  <p className="text-sm text-gray-600">Maintenance issue in Room 205</p>
                  <p className="text-xs text-gray-500">6 hours ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* System Alerts */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Bell className="h-5 w-5 mr-2" />
              System Alerts
            </h2>
            <p className="text-gray-600">Important notifications</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-yellow-800">Pending Bookings</p>
                  <p className="text-sm text-yellow-700">You have 3 pending booking requests</p>
                  <button className="text-xs text-yellow-600 hover:text-yellow-800 mt-1">
                    Review now →
                  </button>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                <MessageSquare className="h-5 w-5 text-red-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-800">Unresolved Complaints</p>
                  <p className="text-sm text-red-700">2 complaints need your attention</p>
                  <button className="text-xs text-red-600 hover:text-red-800 mt-1">
                    View complaints →
                  </button>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-green-800">System Status</p>
                  <p className="text-sm text-green-700">All systems running smoothly</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Property Performance */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center">
            <PieChart className="h-5 w-5 mr-2" />
            Property Performance
          </h2>
          <p className="text-gray-600">Performance metrics by property</p>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center space-x-3">
                <Building2 className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Property A</p>
                  <p className="text-xs text-gray-600">5 rooms • 80% occupancy</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-green-600">₹45,000</p>
                <p className="text-xs text-gray-600">Monthly revenue</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center space-x-3">
                <Building2 className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Property B</p>
                  <p className="text-xs text-gray-600">8 rooms • 62% occupancy</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-green-600">₹38,000</p>
                <p className="text-xs text-gray-600">Monthly revenue</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
