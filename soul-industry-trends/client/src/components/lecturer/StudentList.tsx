import React from 'react';
import { MOCK_STUDENTS } from '@/lib/lecturerData';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Search, Filter, MoreHorizontal, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const StudentList = () => {
    return (
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
            {/* Header / Filter */}
            <div className="p-6 border-b border-stone-100 flex flex-col md:flex-row justify-between items-center gap-4 bg-stone-50/50">
                <h3 className="font-bold text-lg text-slate-800">Enrolled Students</h3>

                <div className="flex items-center gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <input
                            type="text"
                            placeholder="Search students..."
                            className="w-full pl-10 pr-4 py-2 text-sm border border-stone-200 rounded-lg focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                        />
                    </div>
                    <Button variant="outline" size="icon">
                        <Filter className="w-4 h-4 text-stone-500" />
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-stone-50 text-stone-500 font-bold border-b border-stone-100">
                        <tr>
                            <th className="px-6 py-4">Student</th>
                            <th className="px-6 py-4">Course</th>
                            <th className="px-6 py-4">Status & Progress</th>
                            <th className="px-6 py-4">Enrolled Date</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                        {MOCK_STUDENTS.map(student => (
                            <tr key={student.id} className="hover:bg-amber-50/30 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <Avatar className="w-10 h-10 border border-stone-100">
                                            <AvatarImage src={student.avatar} />
                                            <AvatarFallback className="bg-amber-100 text-amber-700 font-bold">{student.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <div className="font-bold text-slate-900">{student.name}</div>
                                            <div className="text-xs text-stone-400">{student.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-medium text-slate-700">
                                    {student.courseName}
                                </td>
                                <td className="px-6 py-4 w-48">
                                    <div className="flex items-center justify-between text-xs mb-1">
                                        <span className={student.progress === 100 ? "text-green-600 font-bold" : "text-slate-500"}>
                                            {student.progress === 100 ? 'Completed' : 'In Progress'}
                                        </span>
                                        <span className="font-mono text-stone-400">{student.progress}%</span>
                                    </div>
                                    <Progress value={student.progress} className="h-1.5" />
                                </td>
                                <td className="px-6 py-4 text-stone-500 whitespace-nowrap">
                                    {student.enrolledDate}
                                    <div className="text-xs text-stone-400 mt-0.5">Active: {student.lastActive}</div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <Button variant="ghost" size="icon" className="hover:text-amber-600 hover:bg-amber-50" title="Message">
                                        <Mail className="w-4 h-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="hover:text-slate-900">
                                        <MoreHorizontal className="w-4 h-4 text-stone-400" />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="p-4 border-t border-stone-100 text-center">
                <Button variant="link" className="text-amber-600 text-xs font-bold uppercase tracking-wider">
                    View All Students ({MOCK_STUDENTS.length})
                </Button>
            </div>
        </div>
    );
};

export default StudentList;
