import React, { useState, useCallback } from "react";
import { Plus, Zap, Settings, Calendar, UserCheck, Eye } from "lucide-react";
import { useTimetableState } from "../../hooks/useTimetableState";
import type { TimetableFormData } from "../../types/timetable";
import {
  TimetableEntryStatus,
  SubstitutionStatus,
} from "../../types/timetable";
import {
  mockWorkingHours,
  mockFacultyAvailability,
  mockClassrooms,
  mockSubjectConstraints,
  mockTimetableEntries,
  mockSubstitutions,
} from "../../data/timetableMockData";
import SetupTab from "../../components/timetable/SetupTab";
import TimetableViewTab from "../../components/timetable/TimetableViewTab";
import SubstitutionsTab from "../../components/timetable/SubstitutionsTab";
import DynamicViewsTab from "../../components/timetable/DynamicViewsTab";
import TimetableFormModal from "../../components/timetable/TimetableFormModal";
import ToastContainer from "../../components/ui/ToastContainer";

interface ToastData {
  id: string;
  type: "success" | "error" | "warning" | "info";
  title: string;
  message?: string;
  duration?: number;
}

const TimetablesPage: React.FC = () => {
  const { state, actions, getFilteredEntries } = useTimetableState();
  const [workingHours, setWorkingHours] = useState(mockWorkingHours);
  const [timetableEntries, setTimetableEntries] =
    useState(mockTimetableEntries);
  const [substitutions, setSubstitutions] = useState(mockSubstitutions);
  const [editingEntry, setEditingEntry] = useState<any>(null);
  const [toasts, setToasts] = useState<ToastData[]>([]);

  // Mock data for form
  const batches = [
    "BTech CSE 2024",
    "BTech ECE 2024",
    "MTech CSE 2024",
    "MBA 2024",
  ];
  const sections = ["Section A", "Section B", "Section C"];

  const addToast = useCallback((toast: Omit<ToastData, "id">) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { ...toast, id }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const handleWorkingHoursChange = (newHours: typeof workingHours) => {
    setWorkingHours(newHours);
    addToast({
      type: "success",
      title: "Working hours updated",
      message: "Configuration saved successfully",
    });
  };

  const handleFormSubmit = (formData: TimetableFormData) => {
    // Check for conflicts
    const hasConflict = timetableEntries.some(
      (entry) =>
        entry.day === formData.day &&
        entry.timeSlot === formData.timeSlot &&
        (entry.facultyId === formData.facultyId ||
          entry.classroomId === formData.classroomId)
    );

    if (hasConflict) {
      addToast({
        type: "error",
        title: "Scheduling conflict detected",
        message: "Faculty or classroom is already booked for this time slot",
      });
      return;
    }

    if (editingEntry) {
      // Update existing entry
      setTimetableEntries((prev) =>
        prev.map((entry) =>
          entry._id === editingEntry._id
            ? { ...entry, ...formData, _id: editingEntry._id }
            : entry
        )
      );
      addToast({
        type: "success",
        title: "Timetable entry updated",
        message: "Entry has been successfully updated",
      });
    } else {
      // Add new entry
      const newEntry = {
        ...formData,
        _id: Date.now().toString(),
        faculty:
          mockFacultyAvailability.find(
            (f) => f.facultyId === formData.facultyId
          )?.facultyName || "",
        classroom:
          mockClassrooms.find((c) => c._id === formData.classroomId)?.name ||
          "",
        isSubstituted: false,
        status: TimetableEntryStatus.ACTIVE,
      };
      setTimetableEntries((prev) => [...prev, newEntry]);
      addToast({
        type: "success",
        title: "Timetable entry created",
        message: "New entry has been added successfully",
      });
    }

    setEditingEntry(null);
    actions.setShowForm(false);
  };

  const handleEdit = (id: string) => {
    const entry = timetableEntries.find((e) => e._id === id);
    if (entry) {
      setEditingEntry(entry);
      actions.setShowForm(true);
    }
  };

  const handleDelete = (id: string) => {
    setTimetableEntries((prev) => prev.filter((entry) => entry._id !== id));
    addToast({
      type: "success",
      title: "Entry deleted",
      message: "Timetable entry has been removed",
    });
  };

  const handleView = () => {
    addToast({
      type: "info",
      title: "Viewing entry",
      message: "Entry details would be displayed here",
    });
  };

  const handleSubstitutionApprove = (id: string) => {
    setSubstitutions((prev) =>
      prev.map((sub) =>
        sub._id === id ? { ...sub, status: SubstitutionStatus.APPROVED } : sub
      )
    );
    addToast({
      type: "success",
      title: "Substitution approved",
      message: "Substitution request has been approved",
    });
  };

  const handleSubstitutionReject = (id: string) => {
    setSubstitutions((prev) =>
      prev.map((sub) =>
        sub._id === id ? { ...sub, status: SubstitutionStatus.REJECTED } : sub
      )
    );
    addToast({
      type: "success",
      title: "Substitution rejected",
      message: "Substitution request has been rejected",
    });
  };

  const handleViewStudent = (studentId: string) => {
    addToast({
      type: "info",
      title: "Student view",
      message: `Showing schedule for ${studentId}`,
    });
  };

  const handleViewTeacher = (teacherId: string) => {
    addToast({
      type: "info",
      title: "Teacher view",
      message: `Showing schedule for ${teacherId}`,
    });
  };

  const handleViewClassroom = (classroomId: string) => {
    addToast({
      type: "info",
      title: "Classroom view",
      message: `Showing schedule for ${classroomId}`,
    });
  };

  const handleViewInstitutional = () => {
    addToast({
      type: "info",
      title: "Institutional view",
      message: "Showing master timetable",
    });
  };

  const generateTimetable = () => {
    actions.setLoading(true);
    setTimeout(() => {
      actions.setLoading(false);
      addToast({
        type: "success",
        title: "Timetable generated",
        message: "New timetable has been generated successfully",
      });
    }, 2000);
  };

  const filteredEntries = getFilteredEntries(timetableEntries);

  const tabs = [
    { id: "setup", label: "Setup & Configuration", icon: Settings },
    { id: "generator", label: "Timetable Generator", icon: Zap },
    { id: "timetable", label: "Timetable View", icon: Calendar },
    { id: "substitutions", label: "Substitutions", icon: UserCheck },
    { id: "views", label: "Dynamic Views", icon: Eye },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">Timetable Management</h1>
          <p className="text-gray-600">
            Comprehensive schedule management and optimization system
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={generateTimetable}
            className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition-colors"
          >
            <Zap className="w-4 h-4" />
            Generate Timetable
          </button>
          <button
            onClick={() => actions.setShowForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Entry
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => actions.setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    state.activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="p-6">
          {state.activeTab === "setup" && (
            <SetupTab
              workingHours={workingHours}
              onWorkingHoursChange={handleWorkingHoursChange}
              facultyAvailability={mockFacultyAvailability}
              classrooms={mockClassrooms}
              subjectConstraints={mockSubjectConstraints}
            />
          )}

          {state.activeTab === "generator" && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-lg text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      Automatic Timetable Generator
                    </h3>
                    <p className="text-blue-100">
                      AI-powered algorithm to create clash-free, optimized
                      schedules
                    </p>
                  </div>
                  <Zap className="w-12 h-12 text-blue-200" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">
                    Generation Settings
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Optimization Level
                      </label>
                      <select className="w-full border border-gray-300 rounded-md px-3 py-2">
                        <option>Basic (Fast)</option>
                        <option>Standard (Balanced)</option>
                        <option>Advanced (Thorough)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Conflict Resolution
                      </label>
                      <select className="w-full border border-gray-300 rounded-md px-3 py-2">
                        <option>Auto-resolve conflicts</option>
                        <option>Flag conflicts for manual review</option>
                        <option>Strict adherence to constraints</option>
                      </select>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm text-gray-700">
                          Include substitute teachers
                        </span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">
                    Generation Status
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        Faculty Assignment
                      </span>
                      <div className="w-5 h-5 border-2 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        Classroom Allocation
                      </span>
                      <div className="w-5 h-5 border-2 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        Conflict Resolution
                      </span>
                      <div className="w-5 h-5 border-2 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        Optimization
                      </span>
                      <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">
                    Quick Actions
                  </h4>
                  <div className="space-y-3">
                    <button
                      onClick={generateTimetable}
                      className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 flex items-center justify-center gap-2"
                    >
                      <Zap className="w-4 h-4" />
                      Generate Timetable
                    </button>
                    <button className="w-full bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700 flex items-center justify-center gap-2">
                      <Zap className="w-4 h-4" />
                      Regenerate
                    </button>
                    <button className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 flex items-center justify-center gap-2">
                      <Zap className="w-4 h-4" />
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {state.activeTab === "timetable" && (
            <TimetableViewTab
              entries={filteredEntries}
              filters={state.filters}
              viewMode={state.viewMode}
              onFiltersChange={actions.setFilters}
              onViewModeChange={actions.setViewMode}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onView={handleView}
            />
          )}

          {state.activeTab === "substitutions" && (
            <SubstitutionsTab
              substitutions={substitutions}
              onApprove={handleSubstitutionApprove}
              onReject={handleSubstitutionReject}
            />
          )}

          {state.activeTab === "views" && (
            <DynamicViewsTab
              entries={timetableEntries}
              onViewStudent={handleViewStudent}
              onViewTeacher={handleViewTeacher}
              onViewClassroom={handleViewClassroom}
              onViewInstitutional={handleViewInstitutional}
            />
          )}
        </div>
      </div>

      {/* Form Modal */}
      <TimetableFormModal
        isOpen={state.showForm}
        onClose={() => {
          actions.setShowForm(false);
          setEditingEntry(null);
        }}
        onSubmit={handleFormSubmit}
        editingEntry={editingEntry}
        facultyList={mockFacultyAvailability}
        classroomList={mockClassrooms}
        batches={batches}
        sections={sections}
      />

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  );
};

export default TimetablesPage;
