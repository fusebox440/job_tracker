import React, { useState } from "react";
import { addJob } from "../../http";
import { enqueueSnackbar } from "notistack";
import PulseLoader from "react-spinners/PulseLoader";

const Modal = ({ setShowModal, getAllJobsData }) => {
  const [formData, setFormData] = useState({
    company: "",
    position: "",
    workLocation: "",
    workType: "",
    status: "",
  });
  const [loading, setLoading] = useState(false);
  // Update form data as user types
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const { data } = await addJob(JSON.stringify(formData));
      getAllJobsData();
      enqueueSnackbar(data.message, {
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "center",
        },
      });
    } catch (error) {
      console.log(error);
      enqueueSnackbar(error.response.data.message, {
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "center",
        },
      });
    } finally {
      setLoading(false);
      setFormData({
        companyName: "",
        position: "",
        location: "",
        workType: "",
        status: "",
      });
      setShowModal(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Premium backdrop with blur */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-950/90 to-ocean-950/80 backdrop-blur-lg"
        onClick={() => setShowModal(false)}
      />
      
      <div className="relative w-full max-w-2xl mx-4 transform transition-all duration-500 scale-100">
        <div className="glass-card rounded-3xl shadow-2xl border border-slate-700/50 overflow-hidden">
          {/* Premium header */}
          <div className="relative bg-gradient-to-r from-slate-800/80 to-slate-900/80 backdrop-blur-sm p-8 border-b border-slate-700/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-ocean-500 to-electric-500 rounded-2xl flex items-center justify-center shadow-neon">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-100 font-display">Add New Job</h3>
                  <p className="text-sm text-electric-400">Track your application journey</p>
                </div>
              </div>
              <button
                type="button"
                className="p-3 rounded-xl glass hover:bg-slate-700/50 transition-all duration-300 text-slate-400 hover:text-electric-400 hover:rotate-90"
                onClick={() => setShowModal(false)}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {/* Header accent line */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric-400 to-transparent opacity-50"></div>
          </div>

          {/* Premium form */}
          <form className="p-8 space-y-6">
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-electric-400 font-display uppercase tracking-wide">
                  Company Name
                </label>
                <div className="relative group">
                  <input
                    type="text"
                    name="company"
                    className={`
                      w-full px-5 py-4 glass-card text-slate-100 text-base 
                      rounded-2xl placeholder-slate-400 border-2 border-transparent
                      focus:outline-none focus:ring-2 focus:ring-electric-400/50 
                      focus:border-electric-400/70 
                      transition-all duration-300 
                      hover:border-ocean-400/50 hover:shadow-md
                      backdrop-blur-md bg-gradient-to-br from-slate-800/60 to-slate-900/60
                      group-hover:bg-slate-800/70
                      focus:bg-slate-800/80 focus:shadow-glow
                    `}
                    placeholder="e.g., Google"
                    value={formData.company}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-electric-400 font-display uppercase tracking-wide">
                  Position
                </label>
                <div className="relative group">
                  <input
                    type="text"
                    name="position"
                    className={`
                      w-full px-5 py-4 glass-card text-slate-100 text-base 
                      rounded-2xl placeholder-slate-400 border-2 border-transparent
                      focus:outline-none focus:ring-2 focus:ring-electric-400/50 
                      focus:border-electric-400/70 
                      transition-all duration-300 
                      hover:border-ocean-400/50 hover:shadow-md
                      backdrop-blur-md bg-gradient-to-br from-slate-800/60 to-slate-900/60
                      group-hover:bg-slate-800/70
                      focus:bg-slate-800/80 focus:shadow-glow
                    `}
                    placeholder="e.g., Software Developer"
                    value={formData.position}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-electric-400 font-display uppercase tracking-wide">
                  Work Type
                </label>
                <div className="relative group">
                  <select
                    name="workType"
                    className={`
                      w-full px-5 py-4 glass-card text-slate-100 text-base 
                      rounded-2xl border-2 border-transparent
                      focus:outline-none focus:ring-2 focus:ring-electric-400/50 
                      focus:border-electric-400/70 
                      transition-all duration-300 
                      hover:border-ocean-400/50 hover:shadow-md
                      backdrop-blur-md bg-gradient-to-br from-slate-800/60 to-slate-900/60
                      group-hover:bg-slate-800/70
                      focus:bg-slate-800/80 focus:shadow-glow
                      appearance-none cursor-pointer
                    `}
                    value={formData.workType}
                    onChange={handleChange}
                  >
                    <option value="" className="bg-slate-800">Select work type</option>
                    <option value="full-time" className="bg-slate-800">Full-Time</option>
                    <option value="part-time" className="bg-slate-800">Part-Time</option>
                    <option value="internship" className="bg-slate-800">Internship</option>
                    <option value="contract-based" className="bg-slate-800">Contract-based</option>
                  </select>
                  {/* Custom dropdown arrow */}
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-electric-400 font-display uppercase tracking-wide">
                  Status
                </label>
                <div className="relative group">
                  <select
                    name="status"
                    className={`
                      w-full px-5 py-4 glass-card text-slate-100 text-base 
                      rounded-2xl border-2 border-transparent
                      focus:outline-none focus:ring-2 focus:ring-electric-400/50 
                      focus:border-electric-400/70 
                      transition-all duration-300 
                      hover:border-ocean-400/50 hover:shadow-md
                      backdrop-blur-md bg-gradient-to-br from-slate-800/60 to-slate-900/60
                      group-hover:bg-slate-800/70
                      focus:bg-slate-800/80 focus:shadow-glow
                      appearance-none cursor-pointer
                    `}
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="" className="bg-slate-800">Select status</option>
                    <option value="pending" className="bg-slate-800">Pending</option>
                    <option value="interview" className="bg-slate-800">Interview</option>
                    <option value="reject" className="bg-slate-800">Rejected</option>
                  </select>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="block text-sm font-semibold text-electric-400 font-display uppercase tracking-wide">
                  Location
                </label>
                <div className="relative group">
                  <input
                    type="text"
                    name="workLocation"
                    className={`
                      w-full px-5 py-4 glass-card text-slate-100 text-base 
                      rounded-2xl placeholder-slate-400 border-2 border-transparent
                      focus:outline-none focus:ring-2 focus:ring-electric-400/50 
                      focus:border-electric-400/70 
                      transition-all duration-300 
                      hover:border-ocean-400/50 hover:shadow-md
                      backdrop-blur-md bg-gradient-to-br from-slate-800/60 to-slate-900/60
                      group-hover:bg-slate-800/70
                      focus:bg-slate-800/80 focus:shadow-glow
                    `}
                    placeholder="e.g., San Francisco, CA"
                    value={formData.workLocation}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Premium submit button */}
            <div className="flex justify-center pt-6">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className={`
                  px-10 py-4 bg-gradient-to-r from-ocean-500 via-ocean-600 to-electric-500 
                  text-white rounded-2xl shadow-neon border border-ocean-400/30
                  hover:shadow-glow-lg hover:border-electric-400/50
                  hover:from-ocean-400 hover:via-electric-500 hover:to-ocean-500
                  active:scale-95 transform transition-all duration-300
                  disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none 
                  disabled:hover:scale-100
                  font-semibold text-base flex items-center space-x-3
                  font-display min-w-[160px] justify-center
                `}
              >
                {loading ? (
                  <PulseLoader color="rgba(148, 163, 184, 0.8)" size={8} />
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                    <span>Add New Job</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Modal;
