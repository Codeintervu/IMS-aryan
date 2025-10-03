import React from "react";
import {
  Search,
  Grid,
  List,
  Calendar,
  Clock,
  Users,
  Building,
  Eye,
  Edit,
  Trash2,
} from "lucide-react";
import type { TimetableEntry, TimetableFilters } from "../../types/timetable";

interface TimetableViewTabProps {
  entries: TimetableEntry[];
  filters: TimetableFilters;
  viewMode: "grid" | "list";
  onFiltersChange: (filters: Partial<TimetableFilters>) => void;
  onViewModeChange: (mode: "grid" | "list") => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

const TimetableViewTab: React.FC<TimetableViewTabProps> = ({
  entries,
  filters,
  viewMode,
  onFiltersChange,
  onViewModeChange,
  onEdit,
  onDelete,
  onView,
}) => {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const timeSlots = [
    "09:00-10:00",
    "10:00-11:00",
    "11:00-12:00",
    "12:00-13:00",
    "13:00-14:00",
    "14:00-15:00",
    "15:00-16:00",
    "16:00-17:00",
  ];

  const getEntryForSlot = (day: string, timeSlot: string) => {
    return entries.find(
      (entry) => entry.day === day && entry.timeSlot === timeSlot
    );
  };

  const getEntryColor = (type: string) => {
    switch (type) {
      case "Lecture":
        return "bg-blue-100 text-blue-800";
      case "Lab":
        return "bg-green-100 text-green-800";
      case "Tutorial":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (entries.length === 0) {
    return (
      <div className="text-center py-12">
        <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No timetable entries found
        </h3>
        <p className="text-gray-600">
          Start by adding timetable entries or adjust your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters and Controls */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search timetable..."
              value={filters.search}
              onChange={(e) => onFiltersChange({ search: e.target.value })}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={filters.day}
            onChange={(e) => onFiltersChange({ day: e.target.value })}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Days</option>
            {days.map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>
          <select
            value={filters.faculty}
            onChange={(e) => onFiltersChange({ faculty: e.target.value })}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Faculty</option>
            {Array.from(new Set(entries.map((e) => e.facultyId))).map(
              (facultyId) => {
                const entry = entries.find((e) => e.facultyId === facultyId);
                return (
                  <option key={facultyId} value={facultyId}>
                    {entry?.faculty}
                  </option>
                );
              }
            )}
          </select>
          <div className="flex gap-2">
            <button
              onClick={() => onViewModeChange("grid")}
              className={`p-2 rounded ${
                viewMode === "grid"
                  ? "bg-blue-100 text-blue-600"
                  : "text-gray-600"
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => onViewModeChange("list")}
              className={`p-2 rounded ${
                viewMode === "list"
                  ? "bg-blue-100 text-blue-600"
                  : "text-gray-600"
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Timetable Grid View */}
      {viewMode === "grid" ? (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Time
                  </th>
                  {days.map((day) => (
                    <th
                      key={day}
                      className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase"
                    >
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {timeSlots.map((timeSlot) => (
                  <tr key={timeSlot}>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">
                      {timeSlot}
                    </td>
                    {days.map((day) => {
                      const entry = getEntryForSlot(day, timeSlot);
                      return (
                        <td key={`${day}-${timeSlot}`} className="px-4 py-3">
                          {entry ? (
                            <div
                              className={`p-2 rounded text-xs ${getEntryColor(
                                entry.type
                              )}`}
                            >
                              <div className="font-medium">{entry.subject}</div>
                              <div>{entry.faculty}</div>
                              <div>{entry.classroom}</div>
                              {entry.isSubstituted && (
                                <div className="text-orange-600">
                                  Sub: {entry.substituteFaculty}
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="text-gray-400 text-xs">Free</div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* List View */
        <div className="space-y-4">
          {entries.map((entry) => (
            <div
              key={entry._id}
              className="bg-white border border-gray-200 rounded-lg p-4"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {entry.subject}
                    </h3>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                      {entry.subjectCode}
                    </span>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${getEntryColor(
                        entry.type
                      )}`}
                    >
                      {entry.type}
                    </span>
                    {entry.isSubstituted && (
                      <span className="bg-orange-100 text-orange-800 text-xs font-medium px-2 py-1 rounded-full">
                        Substituted
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{entry.day}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{entry.timeSlot}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{entry.faculty}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4" />
                      <span>{entry.classroom}</span>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>
                      <strong>Batch:</strong> {entry.batch} - {entry.section}
                    </p>
                    {entry.isSubstituted && (
                      <p>
                        <strong>Substitute:</strong> {entry.substituteFaculty}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => onView(entry._id)}
                    className="text-blue-600 hover:text-blue-900 p-2"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onEdit(entry._id)}
                    className="text-green-600 hover:text-green-900 p-2"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(entry._id)}
                    className="text-red-600 hover:text-red-900 p-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TimetableViewTab;
