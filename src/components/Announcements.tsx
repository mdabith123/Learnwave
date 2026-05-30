import React from 'react';
import { Bell, AlertCircle, Info, CheckCircle } from 'lucide-react';

const announcements = [
  {
    id: 1,
    title: 'New Course Release: Advanced Machine Learning',
    date: 'January 7, 2026',
    type: 'info',
    icon: <Info size={20} />,
    iconBg: '#D4C4B0',
    message: 'Explore cutting-edge ML techniques and algorithms in our latest course offering.'
  },
  {
    id: 2,
    title: 'Maintenance Scheduled',
    date: 'January 10, 2026',
    type: 'warning',
    icon: <AlertCircle size={20} />,
    iconBg: '#E8B870',
    message: 'Platform maintenance from 2:00 AM to 4:00 AM EST. Limited access during this time.'
  },
  {
    id: 3,
    title: 'Winter Semester Registration Open',
    date: 'January 5, 2026',
    type: 'success',
    icon: <CheckCircle size={20} />,
    iconBg: '#A8C69F',
    message: 'Register now for winter semester courses. Early bird discounts available until Jan 15.'
  },
  {
    id: 4,
    title: 'Community Event: Virtual Workshop',
    date: 'January 12, 2026',
    type: 'info',
    icon: <Bell size={20} />,
    iconBg: '#C9B8A3',
    message: 'Join us for a live workshop on effective learning strategies. Register in the Community tab.'
  }
];

export function Announcements() {
  return (
    <div className="">
      <h3 className="text-2xl text-[#4A3F33] mb-6">Announcements</h3>
      <div className="space-y-4">
        {announcements.map((announcement) => (
          <div
            key={announcement.id}
            className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-[#6B5844] flex-shrink-0"
                style={{ backgroundColor: announcement.iconBg }}
              >
                {announcement.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-lg text-[#4A3F33]">{announcement.title}</h4>
                  <span className="text-sm text-[#9B8B7E]">{announcement.date}</span>
                </div>
                <p className="text-sm text-[#6B5844]">{announcement.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
