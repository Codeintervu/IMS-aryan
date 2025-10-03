import React from "react";
import { Edit } from "lucide-react";
import type {
  WorkingHours,
  FacultyAvailability,
  Classroom,
  SubjectConstraint,
} from "../../types/timetable";

interface SetupTabProps {
  workingHours: WorkingHours;
  onWorkingHoursChange: (hours: WorkingHours) => void;
  facultyAvailability: FacultyAvailability[];
  classrooms: Classroom[];
  subjectConstraints: SubjectConstraint[];
}

const SetupTab: React.FC<SetupTabProps> = ({
  workingHours,
  onWorkingHoursChange,
  facultyAvailability,
  classrooms,
  subjectConstraints,
}) => {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  const handleWorkingHoursChange = (
    field: keyof WorkingHours,
    value: string | string[]
  ) => {
    onWorkingHoursChange({
      ...workingHours,
      [field]: value,
    });
  };

  const handleWorkingDaysChange = (day: string, checked: boolean) => {
    const newDays = checked
      ? [...workingHours.workingDays, day]
      : workingHours.workingDays.filter((d) => d !== day);

    handleWorkingHoursChange("workingDays", newDays);
  };

  return (
    <div className="space-y-6">
      {/* Working Hours Configuration */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Working Hours & Days Configuration
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Start Time
            </label>
            <input
              type="time"
              value={workingHours.startTime}
              onChange={(e) =>
                handleWorkingHoursChange("startTime", e.target.value)
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              End Time
            </label>
            <input
              type="time"
              value={workingHours.endTime}
              onChange={(e) =>
                handleWorkingHoursChange("endTime", e.target.value)
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Break Start
            </label>
            <input
              type="time"
              value={workingHours.breakStart}
              onChange={(e) =>
                handleWorkingHoursChange("breakStart", e.target.value)
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Break End
            </label>
            <input
              type="time"
              value={workingHours.breakEnd}
              onChange={(e) =>
                handleWorkingHoursChange("breakEnd", e.target.value)
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Working Days
          </label>
          <div className="flex flex-wrap gap-2">
            {days.map((day) => (
              <label key={day} className="flex items-center">
                <input
                  type="checkbox"
                  checked={workingHours.workingDays.includes(day)}
                  onChange={(e) =>
                    handleWorkingDaysChange(day, e.target.checked)
                  }
                  className="mr-2"
                />
                <span className="text-sm">{day}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Faculty Availability */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Faculty Availability Management
        </h3>
        <div className="space-y-4">
          {facultyAvailability.map((faculty) => (
            <div
              key={faculty.facultyId}
              className="border border-gray-200 rounded-lg p-4"
            >
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-medium text-gray-900">
                  {faculty.facultyName}
                </h4>
                <button className="text-blue-600 hover:text-blue-900">
                  <Edit className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="text-sm font-medium text-green-600 mb-2">
                    Available Slots
                  </h5>
                  <div className="space-y-1">
                    {faculty.availableSlots.map((slot, index) => (
                      <div key={index} className="text-sm text-gray-600">
                        {slot.day}: {slot.startTime} - {slot.endTime}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="text-sm font-medium text-red-600 mb-2">
                    Unavailable Slots
                  </h5>
                  <div className="space-y-1">
                    {faculty.unavailableSlots.map((slot, index) => (
                      <div key={index} className="text-sm text-gray-600">
                        {slot.day}: {slot.startTime} - {slot.endTime} (
                        {slot.reason})
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Classroom Management */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Classroom & Lab Management
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {classrooms.map((classroom) => (
            <div
              key={classroom._id}
              className="border border-gray-200 rounded-lg p-4"
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-gray-900">{classroom.name}</h4>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    classroom.isAvailable
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {classroom.isAvailable ? "Available" : "Occupied"}
                </span>
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <p>
                  <strong>Type:</strong> {classroom.type}
                </p>
                <p>
                  <strong>Capacity:</strong> {classroom.capacity}
                </p>
                <p>
                  <strong>Location:</strong> {classroom.location}
                </p>
                <p>
                  <strong>Equipment:</strong> {classroom.equipment.join(", ")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subject Constraints */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Subject Constraints & Requirements
        </h3>
        <div className="space-y-4">
          {subjectConstraints.map((constraint) => (
            <div
              key={constraint.subjectId}
              className="border border-gray-200 rounded-lg p-4"
            >
              <h4 className="font-medium text-gray-900 mb-2">
                {constraint.subjectName}
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                <div>
                  <strong>Lecture Hours:</strong> {constraint.lectureHours}
                </div>
                <div>
                  <strong>Lab Hours:</strong> {constraint.labHours}
                </div>
                <div>
                  <strong>Preferred Days:</strong>{" "}
                  {constraint.preferredDays.join(", ")}
                </div>
                <div>
                  <strong>Time Slots:</strong>{" "}
                  {constraint.preferredTimeSlots.join(", ")}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SetupTab;
