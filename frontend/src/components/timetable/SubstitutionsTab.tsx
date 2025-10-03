import React from "react";
import type { Substitution } from "../../types/timetable";

interface SubstitutionsTabProps {
  substitutions: Substitution[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

const SubstitutionsTab: React.FC<SubstitutionsTabProps> = ({
  substitutions,
  onApprove,
  onReject,
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (substitutions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-gray-400 text-xl">📋</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No substitutions found
        </h3>
        <p className="text-gray-600">
          All substitution requests have been processed.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Substitution Management
        </h3>
        <div className="space-y-4">
          {substitutions.map((substitution) => (
            <div
              key={substitution._id}
              className="border border-gray-200 rounded-lg p-4"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-medium text-gray-900">
                      {substitution.originalFaculty} →{" "}
                      {substitution.substituteFaculty}
                    </h4>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(
                        substitution.status
                      )}`}
                    >
                      {substitution.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                    <div>
                      <strong>Date:</strong> {substitution.date}
                    </div>
                    <div>
                      <strong>Time:</strong> {substitution.timeSlot}
                    </div>
                    <div>
                      <strong>Subject:</strong> {substitution.subject}
                    </div>
                    <div>
                      <strong>Reason:</strong> {substitution.reason}
                    </div>
                  </div>
                </div>
                {substitution.status === "Pending" && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => onApprove(substitution._id)}
                      className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => onReject(substitution._id)}
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubstitutionsTab;
