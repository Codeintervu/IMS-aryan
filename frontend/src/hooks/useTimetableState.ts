import { useReducer, useMemo } from "react";
import type {
  TimetableState,
  TimetableFilters,
  TimetableEntry,
} from "../types/timetable";

// Action types
type TimetableAction =
  | { type: "SET_ACTIVE_TAB"; payload: TimetableState["activeTab"] }
  | { type: "SET_FILTERS"; payload: Partial<TimetableFilters> }
  | { type: "SET_VIEW_MODE"; payload: "grid" | "list" }
  | { type: "SET_SHOW_FORM"; payload: boolean }
  | { type: "SET_EDITING_ID"; payload: string | null }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "CLEAR_FILTERS" }
  | { type: "RESET_STATE" };

// Initial state
const initialState: TimetableState = {
  activeTab: "setup",
  filters: {
    search: "",
    day: "",
    faculty: "",
    classroom: "",
  },
  viewMode: "grid",
  showForm: false,
  editingId: null,
  loading: false,
  error: null,
};

// Reducer function
function timetableReducer(
  state: TimetableState,
  action: TimetableAction
): TimetableState {
  switch (action.type) {
    case "SET_ACTIVE_TAB":
      return { ...state, activeTab: action.payload };

    case "SET_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case "SET_VIEW_MODE":
      return { ...state, viewMode: action.payload };

    case "SET_SHOW_FORM":
      return { ...state, showForm: action.payload };

    case "SET_EDITING_ID":
      return { ...state, editingId: action.payload };

    case "SET_LOADING":
      return { ...state, loading: action.payload };

    case "SET_ERROR":
      return { ...state, error: action.payload };

    case "CLEAR_FILTERS":
      return {
        ...state,
        filters: {
          search: "",
          day: "",
          faculty: "",
          classroom: "",
        },
      };

    case "RESET_STATE":
      return initialState;

    default:
      return state;
  }
}

// Custom hook
export function useTimetableState() {
  const [state, dispatch] = useReducer(timetableReducer, initialState);

  // Memoized filtered entries
  const getFilteredEntries = (entries: TimetableEntry[]) => {
    return useMemo(() => {
      return entries.filter((entry) => {
        const matchesSearch =
          !state.filters.search ||
          entry.subject
            .toLowerCase()
            .includes(state.filters.search.toLowerCase()) ||
          entry.faculty
            .toLowerCase()
            .includes(state.filters.search.toLowerCase()) ||
          entry.classroom
            .toLowerCase()
            .includes(state.filters.search.toLowerCase());

        const matchesDay =
          !state.filters.day || entry.day === state.filters.day;
        const matchesFaculty =
          !state.filters.faculty || entry.facultyId === state.filters.faculty;
        const matchesClassroom =
          !state.filters.classroom ||
          entry.classroomId === state.filters.classroom;

        return (
          matchesSearch && matchesDay && matchesFaculty && matchesClassroom
        );
      });
    }, [entries, state.filters]);
  };

  // Action creators
  const actions = {
    setActiveTab: (tab: TimetableState["activeTab"]) =>
      dispatch({ type: "SET_ACTIVE_TAB", payload: tab }),

    setFilters: (filters: Partial<TimetableFilters>) =>
      dispatch({ type: "SET_FILTERS", payload: filters }),

    setViewMode: (mode: "grid" | "list") =>
      dispatch({ type: "SET_VIEW_MODE", payload: mode }),

    setShowForm: (show: boolean) =>
      dispatch({ type: "SET_SHOW_FORM", payload: show }),

    setEditingId: (id: string | null) =>
      dispatch({ type: "SET_EDITING_ID", payload: id }),

    setLoading: (loading: boolean) =>
      dispatch({ type: "SET_LOADING", payload: loading }),

    setError: (error: string | null) =>
      dispatch({ type: "SET_ERROR", payload: error }),

    clearFilters: () => dispatch({ type: "CLEAR_FILTERS" }),

    resetState: () => dispatch({ type: "RESET_STATE" }),
  };

  return {
    state,
    actions,
    getFilteredEntries,
  };
}
