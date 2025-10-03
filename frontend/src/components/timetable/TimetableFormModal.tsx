import React, { useState, useEffect } from "react";
import { X, Save, AlertCircle } from "lucide-react";
import { TimetableEntryType } from "../../types/timetable";
import type { TimetableFormData } from "../../types/timetable";
// Force refresh

interface TimetableFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: TimetableFormData) => void;
  editingEntry?: any;
  facultyList: any[];
  classroomList: any[];
  batches: string[];
  sections: string[];
}

const TimetableFormModal: React.FC<TimetableFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  editingEntry,
  facultyList,
  classroomList,
  batches,
  sections,
}) => {
  const [formData, setFormData] = useState<TimetableFormData>({
    day: "",
    timeSlot: "",
    subject: "",
    subjectCode: "",
    facultyId: "",
    classroomId: "",
    batch: "",
    section: "",
    type: TimetableEntryType.LECTURE,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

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

  useEffect(() => {
    if (editingEntry) {
      setFormData({
        day: editingEntry.day || "",
        timeSlot: editingEntry.timeSlot || "",
        subject: editingEntry.subject || "",
        subjectCode: editingEntry.subjectCode || "",
        facultyId: editingEntry.facultyId || "",
        classroomId: editingEntry.classroomId || "",
        batch: editingEntry.batch || "",
        section: editingEntry.section || "",
        type: editingEntry.type || TimetableEntryType.LECTURE,
      });
    } else {
      setFormData({
        day: "",
        timeSlot: "",
        subject: "",
        subjectCode: "",
        facultyId: "",
        classroomId: "",
        batch: "",
        section: "",
        type: TimetableEntryType.LECTURE,
      });
    }
    setErrors({});
  }, [editingEntry, isOpen]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.day) newErrors.day = "Day is required";
    if (!formData.timeSlot) newErrors.timeSlot = "Time slot is required";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.subjectCode.trim())
      newErrors.subjectCode = "Subject code is required";
    if (!formData.facultyId) newErrors.facultyId = "Faculty is required";
    if (!formData.classroomId) newErrors.classroomId = "Classroom is required";
    if (!formData.batch) newErrors.batch = "Batch is required";
    if (!formData.section) newErrors.section = "Section is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      onClose();
    }
  };

  const handleChange = (field: keyof TimetableFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">
            {editingEntry ? "Edit Timetable Entry" : "Add Timetable Entry"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Day *
              </label>
              <select
                value={formData.day}
                onChange={(e) => handleChange("day", e.target.value)}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.day ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select Day</option>
                {days.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
              {errors.day && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.day}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time Slot *
              </label>
              <select
                value={formData.timeSlot}
                onChange={(e) => handleChange("timeSlot", e.target.value)}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.timeSlot ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select Time Slot</option>
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {errors.timeSlot && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.timeSlot}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject *
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => handleChange("subject", e.target.value)}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.subject ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter subject name"
              />
              {errors.subject && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject Code *
              </label>
              <input
                type="text"
                value={formData.subjectCode}
                onChange={(e) => handleChange("subjectCode", e.target.value)}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.subjectCode ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter subject code"
              />
              {errors.subjectCode && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.subjectCode}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Faculty *
              </label>
              <select
                value={formData.facultyId}
                onChange={(e) => handleChange("facultyId", e.target.value)}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.facultyId ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select Faculty</option>
                {facultyList.map((faculty) => (
                  <option key={faculty.facultyId} value={faculty.facultyId}>
                    {faculty.facultyName}
                  </option>
                ))}
              </select>
              {errors.facultyId && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.facultyId}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Classroom *
              </label>
              <select
                value={formData.classroomId}
                onChange={(e) => handleChange("classroomId", e.target.value)}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.classroomId ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select Classroom</option>
                {classroomList.map((classroom) => (
                  <option key={classroom._id} value={classroom._id}>
                    {classroom.name} ({classroom.type})
                  </option>
                ))}
              </select>
              {errors.classroomId && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.classroomId}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Batch *
              </label>
              <select
                value={formData.batch}
                onChange={(e) => handleChange("batch", e.target.value)}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.batch ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select Batch</option>
                {batches.map((batch) => (
                  <option key={batch} value={batch}>
                    {batch}
                  </option>
                ))}
              </select>
              {errors.batch && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.batch}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Section *
              </label>
              <select
                value={formData.section}
                onChange={(e) => handleChange("section", e.target.value)}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.section ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select Section</option>
                {sections.map((section) => (
                  <option key={section} value={section}>
                    {section}
                  </option>
                ))}
              </select>
              {errors.section && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.section}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type *
              </label>
              <select
                value={formData.type}
                onChange={(e) =>
                  handleChange("type", e.target.value as TimetableEntryType)
                }
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={TimetableEntryType.LECTURE}>Lecture</option>
                <option value={TimetableEntryType.LAB}>Lab</option>
                <option value={TimetableEntryType.TUTORIAL}>Tutorial</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {editingEntry ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TimetableFormModal;
