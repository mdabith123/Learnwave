import React from 'react';
import { FileText, Download, Calendar } from 'lucide-react';

const circulars = [
  {
    id: 1,
    title: 'Updated Academic Calendar 2026',
    date: 'January 6, 2026',
    category: 'Academic',
    iconBg: '#D4C4B0',
    fileSize: '2.4 MB'
  },
  {
    id: 2,
    title: 'New Assessment Guidelines',
    date: 'January 4, 2026',
    category: 'Policy',
    iconBg: '#C9B8A3',
    fileSize: '1.8 MB'
  },
  {
    id: 3,
    title: 'Holiday Schedule - Winter Break',
    date: 'December 28, 2025',
    category: 'Schedule',
    iconBg: '#BFA992',
    fileSize: '890 KB'
  },
  {
    id: 4,
    title: 'Research Grant Opportunities',
    date: 'December 20, 2025',
    category: 'Opportunities',
    iconBg: '#D4C4B0',
    fileSize: '3.2 MB'
  },
  {
    id: 5,
    title: 'Library Resources Update',
    date: 'December 15, 2025',
    category: 'Resources',
    iconBg: '#C9B8A3',
    fileSize: '1.5 MB'
  },
  {
    id: 6,
    title: 'Student Code of Conduct',
    date: 'December 10, 2025',
    category: 'Policy',
    iconBg: '#BFA992',
    fileSize: '2.1 MB'
  }
];

export function Circulars() {
  return (
    <div className="">
      <h3 className="text-2xl text-[#4A3F33] mb-6">Circulars</h3>
      <div className="grid grid-cols-2 gap-6">
        {circulars.map((circular) => (
          <div
            key={circular.id}
            className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-[#6B5844]"
                style={{ backgroundColor: circular.iconBg }}
              >
                <FileText size={24} />
              </div>
              <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-[#F5F0EA] rounded-xl text-[#6B5844]">
                <Download size={18} />
              </button>
            </div>

            <h4 className="text-lg text-[#4A3F33] mb-2">{circular.title}</h4>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-[#9B8B7E]">
                <Calendar size={14} />
                <span>{circular.date}</span>
              </div>
              <span className="text-[#9B8B7E]">{circular.fileSize}</span>
            </div>

            <div className="mt-3">
              <span className="inline-block px-3 py-1 rounded-full text-xs bg-[#F5F0EA] text-[#6B5844]">
                {circular.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
