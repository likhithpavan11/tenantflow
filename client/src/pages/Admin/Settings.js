import React, { useEffect, useState } from 'react';
import { adminAPI } from '../../utils/api';
import toast from 'react-hot-toast';
import { 
  Settings as SettingsIcon, 
  Save, 
  RefreshCw, 
  Database, 
  Shield, 
  Mail, 
  FileText,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react';

const AdminSettings = () => {
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [backupLoading, setBackupLoading] = useState(false);
  const [restoreLoading, setRestoreLoading] = useState(false);
  const [showBackupModal, setShowBackupModal] = useState(false);
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [backupData, setBackupData] = useState(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getSettings();
      setSettings(response.data.settings || {});
    } catch (error) {
      console.error('Error fetching settings:', error);
      toast.error('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        value: value
      }
    }));
  };

  const handleSaveSettings = async () => {
    try {
      setSaving(true);
      const settingsToUpdate = {};
      Object.keys(settings).forEach(key => {
        settingsToUpdate[key] = settings[key].value;
      });
      
      await adminAPI.updateSettings(settingsToUpdate);
      toast.success('Settings saved successfully');
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleCreateBackup = async () => {
    try {
      setBackupLoading(true);
      const response = await adminAPI.createBackup();
      toast.success('Backup created successfully');
      setBackupData(response.data);
      setShowBackupModal(true);
    } catch (error) {
      console.error('Error creating backup:', error);
      toast.error('Failed to create backup');
    } finally {
      setBackupLoading(false);
    }
  };

  const handleRestoreBackup = async () => {
    if (!backupData) {
      toast.error('No backup data available');
      return;
    }

    try {
      setRestoreLoading(true);
      await adminAPI.restoreBackup(backupData, true);
      toast.success('Data restored successfully');
      setShowRestoreModal(false);
      setBackupData(null);
    } catch (error) {
      console.error('Error restoring backup:', error);
      toast.error('Failed to restore backup');
    } finally {
      setRestoreLoading(false);
    }
  };

  const getSettingIcon = (key) => {
    if (key.includes('email') || key.includes('notification')) return <Mail className="h-5 w-5" />;
    if (key.includes('file') || key.includes('upload')) return <FileText className="h-5 w-5" />;
    if (key.includes('security') || key.includes('password')) return <Shield className="h-5 w-5" />;
    return <SettingsIcon className="h-5 w-5" />;
  };

  const getSettingType = (key, value) => {
    if (key.includes('enabled') || key.includes('notification')) return 'boolean';
    if (key.includes('size') || key.includes('port') || key.includes('hours')) return 'number';
    return 'text';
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <SettingsIcon className="h-6 w-6 mr-2" />
            System Settings
          </h1>
          <p className="text-gray-600">Configure system-wide settings and preferences</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleCreateBackup}
            disabled={backupLoading}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {backupLoading ? (
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Database className="h-4 w-4 mr-2" />
            )}
            {backupLoading ? 'Creating...' : 'Create Backup'}
          </button>
          <button
            onClick={() => setShowRestoreModal(true)}
            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Restore Data
          </button>
        </div>
      </div>

      {/* System Settings */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">General Settings</h2>
          <p className="text-gray-600">Configure basic system parameters</p>
        </div>
        <div className="p-6 space-y-6">
          {Object.entries(settings).map(([key, setting]) => {
            const settingType = getSettingType(key, setting.value);
            return (
              <div key={key} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getSettingIcon(key)}
                  <div>
                    <label className="text-sm font-medium text-gray-900">
                      {key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </label>
                    {setting.description && (
                      <p className="text-sm text-gray-500">{setting.description}</p>
                    )}
                  </div>
                </div>
                <div className="flex-1 max-w-xs ml-4">
                  {settingType === 'boolean' ? (
                    <select
                      value={setting.value}
                      onChange={(e) => handleSettingChange(key, e.target.value)}
                      className="input w-full"
                    >
                      <option value="true">Enabled</option>
                      <option value="false">Disabled</option>
                    </select>
                  ) : settingType === 'number' ? (
                    <input
                      type="number"
                      value={setting.value}
                      onChange={(e) => handleSettingChange(key, e.target.value)}
                      className="input w-full"
                    />
                  ) : (
                    <input
                      type="text"
                      value={setting.value}
                      onChange={(e) => handleSettingChange(key, e.target.value)}
                      className="input w-full"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            onClick={handleSaveSettings}
            disabled={saving}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? (
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>

      {/* Backup Modal */}
      {showBackupModal && backupData && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-1/2 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900 flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2 text-green-500" />
                  Backup Created Successfully
                </h3>
                <button
                  onClick={() => setShowBackupModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    <div>
                      <p className="text-sm font-medium text-green-800">Backup Details</p>
                      <p className="text-sm text-green-700">
                        Backup ID: {backupData.backupId}
                      </p>
                      <p className="text-sm text-green-700">
                        Created: {new Date(backupData.timestamp).toLocaleString()}
                      </p>
                      <p className="text-sm text-green-700">
                        Tables backed up: {backupData.tablesBackedUp}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 mr-2" />
                    <div>
                      <p className="text-sm font-medium text-yellow-800">Important</p>
                      <p className="text-sm text-yellow-700">
                        In a production environment, backup data should be stored securely and encrypted.
                        This is a demonstration of the backup functionality.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setShowBackupModal(false)}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Restore Modal */}
      {showRestoreModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-1/2 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900 flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-red-500" />
                  Restore Data
                </h3>
                <button
                  onClick={() => setShowRestoreModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
                    <div>
                      <p className="text-sm font-medium text-red-800">Warning</p>
                      <p className="text-sm text-red-700">
                        This action will restore data from a backup. This may overwrite current data.
                        Make sure you have a recent backup before proceeding.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 mr-2" />
                    <div>
                      <p className="text-sm font-medium text-yellow-800">Note</p>
                      <p className="text-sm text-yellow-700">
                        This is a demonstration. In a production environment, you would upload a backup file
                        and verify its integrity before restoring.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowRestoreModal(false)}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRestoreBackup}
                  disabled={restoreLoading}
                  className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                >
                  {restoreLoading ? (
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Database className="h-4 w-4 mr-2" />
                  )}
                  {restoreLoading ? 'Restoring...' : 'Restore Data'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSettings;
