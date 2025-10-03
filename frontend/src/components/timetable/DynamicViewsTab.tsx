import React, { useState } from "react";
import { Users, UserCheck, Building, CalendarDays } from "lucide-react";
import type { TimetableEntry } from "../../types/timetable";

interface DynamicViewsTabProps {
  entries: TimetableEntry[];
  onViewStudent: (studentId: string) => void;
  onViewTeacher: (teacherId: string) => void;
  onViewClassroom: (classroomId: string) => void;
  onViewInstitutional: () => void;
}

const DynamicViewsTab: React.FC<DynamicViewsTabProps> = ({
  entries,
  onViewStudent,
  onViewTeacher,
  onViewClassroom,
  onViewInstitutional,
}) => {
  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedTeacher, setSelectedTeacher] = useState("");
  const [selectedClassroom, setSelectedClassroom] = useState("");

  // Get unique students, teachers, and classrooms from entries
  const students = Array.from(
    new Set(entries.map((e) => `${e.batch} - ${e.section}`))
  );
  const teachers = Array.from(new Set(entries.map((e) => e.faculty)));
  const classrooms = Array.from(new Set(entries.map((e) => e.classroom)));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Student View</h3>
            <Users className="w-6 h-6 text-blue-500" />
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Personal schedule for individual students
          </p>
          <div className="space-y-3">
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            >
              <option value="">Select Student Batch</option>
              {students.map((student, index) => (
                <option key={index} value={student}>
                  {student}
                </option>
              ))}
            </select>
            <button
              onClick={() => onViewStudent(selectedStudent)}
              disabled={!selectedStudent}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              View Student Schedule
            </button>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Teacher View</h3>
            <UserCheck className="w-6 h-6 text-green-500" />
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Schedule for specific faculty members
          </p>
          <div className="space-y-3">
            <select
              value={selectedTeacher}
              onChange={(e) => setSelectedTeacher(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            >
              <option value="">Select Teacher</option>
              {teachers.map((teacher, index) => (
                <option key={index} value={teacher}>
                  {teacher}
                </option>
              ))}
            </select>
            <button
              onClick={() => onViewTeacher(selectedTeacher)}
              disabled={!selectedTeacher}
              className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              View Teacher Schedule
            </button>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Classroom View</h3>
            <Building className="w-6 h-6 text-purple-500" />
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Room-wise schedule and availability
          </p>
          <div className="space-y-3">
            <select
              value={selectedClassroom}
              onChange={(e) => setSelectedClassroom(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            >
              <option value="">Select Classroom</option>
              {classrooms.map((classroom, index) => (
                <option key={index} value={classroom}>
                  {classroom}
                </option>
              ))}
            </select>
            <button
              onClick={() => onViewClassroom(selectedClassroom)}
              disabled={!selectedClassroom}
              className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              View Room Schedule
            </button>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Institutional View</h3>
            <CalendarDays className="w-6 h-6 text-orange-500" />
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Master timetable for entire institution
          </p>
          <button
            onClick={onViewInstitutional}
            className="w-full bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 transition-colors"
          >
            View Master Timetable
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Notification Settings
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Timetable Changes</h4>
              <p className="text-sm text-gray-600">
                Notify when timetable is modified
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Substitution Alerts</h4>
              <p className="text-sm text-gray-600">
                Notify about teacher substitutions
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Room Conflicts</h4>
              <p className="text-sm text-gray-600">
                Alert about classroom double-booking
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DynamicViewsTab;
