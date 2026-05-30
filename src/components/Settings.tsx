import React, { useState, useEffect } from 'react';
import { User, Bell, Lock, Monitor, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';

export function Settings() {
    const { user, token } = useAuth();
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    // Form states
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        usn: ''
    });

    const [notifications, setNotifications] = useState({
        emailNotifs: true,
        pushNotifs: false,
        announcementNotifs: true,
        assignmentNotifs: true
    });

    const [password, setPassword] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                phone: user.phone || '',
                usn: user.usn || ''
            });
        }
    }, [user]);

    const handleSaveProfile = async () => {
        setSaving(true);
        try {
            const response = await fetch('/api/student/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                alert('Profile updated successfully!');
            } else {
                alert('Failed to update profile');
            }
        } catch (error) {
            console.error('Profile update error:', error);
            alert('An error occurred');
        } finally {
            setSaving(false);
        }
    };

    const handleSaveNotifications = async () => {
        setSaving(true);
        try {
            const response = await fetch('/api/student/settings/notifications', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(notifications)
            });

            if (response.ok) {
                alert('Notification preferences updated!');
            }
        } catch (error) {
            console.error('Notification update error:', error);
        } finally {
            setSaving(false);
        }
    };

    const handleChangePassword = async () => {
        if (password.newPassword !== password.confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        setSaving(true);
        try {
            const response = await fetch('/api/student/settings/password', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    currentPassword: password.currentPassword,
                    newPassword: password.newPassword
                })
            });

            if (response.ok) {
                alert('Password changed successfully!');
                setPassword({ currentPassword: '', newPassword: '', confirmPassword: '' });
            } else {
                const data = await response.json();
                alert(data.error || 'Failed to change password');
            }
        } catch (error) {
            console.error('Password change error:', error);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div>
                <h3 className="text-2xl text-[#4A3F33] mb-2">Settings</h3>
                <p className="text-[#9B8B7E]">Manage your account preferences and application settings</p>
            </div>

            <div className="grid gap-6">
                {/* Profile Settings */}
                <Card className="bg-white/80 border-[#E8DFD3]">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-[#F5F0EA] rounded-lg text-[#6B5844]">
                                <User size={24} />
                            </div>
                            <div>
                                <CardTitle className="text-lg text-[#4A3F33]">Account Information</CardTitle>
                                <CardDescription>Update your personal details</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="fullName">Full Name</Label>
                                <Input
                                    id="fullName"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="border-[#E8DFD3]"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="border-[#E8DFD3]"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input
                                    id="phone"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className="border-[#E8DFD3]"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="usn">USN</Label>
                                <Input
                                    id="usn"
                                    value={formData.usn}
                                    disabled
                                    className="border-[#E8DFD3] bg-gray-50"
                                />
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <Button
                                onClick={handleSaveProfile}
                                disabled={saving}
                                className="bg-[#6B5844] hover:bg-[#8B735B] text-white"
                            >
                                {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                                Save Changes
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Password Change */}
                <Card className="bg-white/80 border-[#E8DFD3]">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-[#F5F0EA] rounded-lg text-[#6B5844]">
                                <Lock size={24} />
                            </div>
                            <div>
                                <CardTitle className="text-lg text-[#4A3F33]">Change Password</CardTitle>
                                <CardDescription>Update your password to keep your account secure</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="currentPassword">Current Password</Label>
                            <Input
                                id="currentPassword"
                                type="password"
                                value={password.currentPassword}
                                onChange={(e) => setPassword({ ...password, currentPassword: e.target.value })}
                                className="border-[#E8DFD3]"
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="newPassword">New Password</Label>
                                <Input
                                    id="newPassword"
                                    type="password"
                                    value={password.newPassword}
                                    onChange={(e) => setPassword({ ...password, newPassword: e.target.value })}
                                    className="border-[#E8DFD3]"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">Confirm Password</Label>
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    value={password.confirmPassword}
                                    onChange={(e) => setPassword({ ...password, confirmPassword: e.target.value })}
                                    className="border-[#E8DFD3]"
                                />
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <Button
                                onClick={handleChangePassword}
                                disabled={saving}
                                className="bg-[#6B5844] hover:bg-[#8B735B] text-white"
                            >
                                {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                                Change Password
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Notifications */}
                <Card className="bg-white/80 border-[#E8DFD3]">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-[#F5F0EA] rounded-lg text-[#6B5844]">
                                <Bell size={24} />
                            </div>
                            <div>
                                <CardTitle className="text-lg text-[#4A3F33]">Notifications</CardTitle>
                                <CardDescription>Configure how you want to be notified</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label className="text-base">Email Notifications</Label>
                                <p className="text-sm text-[#9B8B7E]">Receive daily summaries and important alerts</p>
                            </div>
                            <Switch
                                checked={notifications.emailNotifs}
                                onCheckedChange={(checked) => setNotifications({ ...notifications, emailNotifs: checked })}
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label className="text-base">Push Notifications</Label>
                                <p className="text-sm text-[#9B8B7E]">Get real-time updates on your devices</p>
                            </div>
                            <Switch
                                checked={notifications.pushNotifs}
                                onCheckedChange={(checked) => setNotifications({ ...notifications, pushNotifs: checked })}
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label className="text-base">Announcement Notifications</Label>
                                <p className="text-sm text-[#9B8B7E]">Get notified about new announcements</p>
                            </div>
                            <Switch
                                checked={notifications.announcementNotifs}
                                onCheckedChange={(checked) => setNotifications({ ...notifications, announcementNotifs: checked })}
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label className="text-base">Assignment Notifications</Label>
                                <p className="text-sm text-[#9B8B7E]">Get reminders for assignment deadlines</p>
                            </div>
                            <Switch
                                checked={notifications.assignmentNotifs}
                                onCheckedChange={(checked) => setNotifications({ ...notifications, assignmentNotifs: checked })}
                            />
                        </div>
                        <div className="flex justify-end">
                            <Button
                                onClick={handleSaveNotifications}
                                disabled={saving}
                                className="bg-[#6B5844] hover:bg-[#8B735B] text-white"
                            >
                                {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                                Save Preferences
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
