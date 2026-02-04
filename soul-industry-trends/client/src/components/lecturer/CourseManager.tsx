import React from 'react';
import { REGISTRATION_COURSES } from '@/lib/courseData';
import { Edit, Eye, MoreHorizontal, Plus, Users, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Link } from 'wouter';

const CourseManager = () => {
    // In a real app, we would filter by the logged-in lecturer's ID.
    // Here we just grab the first few or specific mocks.
    const myCourses = REGISTRATION_COURSES.filter(c => c.instructorId === 'yingtong');

    return (
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
                <h3 className="font-bold text-lg text-slate-800">My Courses</h3>
                <Button className="bg-amber-600 hover:bg-amber-700 text-white gap-2">
                    <Plus className="w-4 h-4" /> Create New
                </Button>
            </div>

            <div className="divide-y divide-stone-100">
                {myCourses.map((course) => (
                    <div key={course.id} className="p-6 flex items-center gap-6 hover:bg-stone-50 transition-colors group">
                        {/* Thumbnail */}
                        <div className="w-24 h-16 bg-stone-200 rounded-lg overflow-hidden shrink-0 relative">
                            <img
                                src={course.image}
                                alt={course.title}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                            />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-slate-900 truncate mb-1">{course.title}</h4>
                            <div className="flex items-center gap-4 text-xs text-stone-500">
                                <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> {course.duration}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Users className="w-3 h-3" /> {(Math.random() * 500 + 100).toFixed(0)} Students
                                </span>
                                <span className={cn(
                                    "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                                    "bg-green-100 text-green-700"
                                )}>
                                    Published
                                </span>
                            </div>
                        </div>

                        {/* Stats (Revenue Mini) */}
                        <div className="text-right hidden md:block">
                            <div className="text-sm font-bold text-slate-700">$ {(course.price * 0.8 * 25).toLocaleString()}</div>
                            <div className="text-xs text-stone-400">Total Revenue</div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className="hover:bg-amber-50 hover:text-amber-600" title="Edit Quest">
                                <Link href={`/lecturer/courses/${course.id}/edit`}>
                                    <Edit className="w-4 h-4" />
                                </Link>
                            </Button>
                            <Button variant="ghost" size="icon" className="hover:bg-amber-50 hover:text-amber-600" title="Preview">
                                <Link href={`/courses/${course.id}`}>
                                    <Eye className="w-4 h-4" />
                                </Link>
                            </Button>
                            <Button variant="ghost" size="icon">
                                <MoreHorizontal className="w-4 h-4 text-stone-400" />
                            </Button>
                        </div>
                    </div>
                ))}

                {myCourses.length === 0 && (
                    <div className="p-12 text-center text-stone-400">
                        <p>No courses found. Start creating your masterpiece today!</p>
                    </div>
                )}
            </div>

            {/* Footer / Pagination Mock */}
            <div className="p-4 bg-stone-50 border-t border-stone-100 text-center text-xs text-stone-500">
                Displaying {myCourses.length} courses
            </div>
        </div>
    );
};

export default CourseManager;
