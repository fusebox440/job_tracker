import React, { useEffect, useState } from "react";
import { Navbar } from "../components/shared";
import Modal from "../components/createModal/Modal";
import { getJobs } from "../http";
import { useDispatch, useSelector } from "react-redux";
import { setJobs, setSuccess } from "../feature/jobs/jobSlice";
import Table from "../components/table/Table";
import Pagination from "../components/pagination/Pagination";
import Category from "../components/category/Category";
import Search from "../components/shared/Search";
import Drawer from "../components/drawer/Drawer";

const Dashboard = () => {
  const [showModal, setShowModal] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const dispatch = useDispatch();
  const jobs = useSelector((state) => state.job.jobs);

  const totalJobs = useSelector((state) => state.job.totalJobs);
  
  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };
  const getAllJobsData = async () => {
    try {
      const { data } = await getJobs();
      console.log("geting job api:", data);
      dispatch(setSuccess(data));
      dispatch(setJobs(data));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllJobsData();
  }, []);

  return (
    <>
      <Navbar toggleDrawer={toggleDrawer}/>
    
      <section className="min-h-screen pt-28 relative overflow-hidden">
        {/* Premium animated background */}
        <div className="absolute inset-0 bg-mesh opacity-5 animate-pulse"></div>
        
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
          {/* Premium Header Section */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-ocean-500 via-electric-400 to-ocean-600 rounded-3xl flex items-center justify-center shadow-neon floating">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-100 via-electric-400 to-slate-100 bg-clip-text text-transparent font-display">
                    Dashboard
                  </h1>
                  <p className="text-slate-400 text-lg font-medium mt-1">
                    Your career journey, beautifully organized
                  </p>
                </div>
              </div>
              
              {/* Stats cards */}
              <div className="flex flex-wrap gap-4 mt-6">
                <div className="glass-card px-4 py-2 rounded-xl border border-success-500/30">
                  <span className="text-success-400 font-semibold text-sm">{totalJobs} Applications</span>
                </div>
              </div>
            </div>
            
            <button
              className={`
                bg-gradient-to-r from-ocean-500 via-ocean-600 to-electric-500 
                text-white font-semibold px-8 py-4 rounded-2xl 
                flex items-center space-x-3 transition-all duration-300
                shadow-neon border border-ocean-400/30
                hover:shadow-glow-lg hover:border-electric-400/50
                hover:from-ocean-400 hover:via-electric-500 hover:to-ocean-500
                active:scale-95 transform
                font-display text-base
                group hover-lift
              `}
              onClick={() => setShowModal(true)}
            >
              <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center group-hover:rotate-180 transition-transform duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="3"
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </div>
              <span>Add New Application</span>
            </button>
          </div>

          {/* Category Filter */}
          <Category />

          {/* Search Bar - Mobile */}
          <div className="md:hidden mb-8">
            <Search />
          </div>

          {/* Modal */}
          {showModal && (
            <Modal
              setShowModal={setShowModal}
              getAllJobsData={getAllJobsData}
            />
          )}

          {/* Premium Jobs Display */}
          {totalJobs === 0 ? (
            <div className="flex items-center justify-center min-h-[500px]">
              <div className="text-center max-w-md">
                <div className="relative mb-8">
                  <div className="w-32 h-32 mx-auto glass-card rounded-full flex items-center justify-center border border-slate-700/50 floating">
                    <svg className="w-16 h-16 text-electric-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  {/* Floating particles */}
                  <div className="absolute top-4 right-8 w-2 h-2 bg-electric-400 rounded-full animate-bounce-gentle"></div>
                  <div className="absolute bottom-4 left-8 w-1.5 h-1.5 bg-ocean-500 rounded-full animate-pulse-slow"></div>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-100 mb-4 font-display">
                  Ready to launch your career?
                </h3>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  Start tracking your job applications with our beautiful interface. 
                  Organized and designed for success.
                </p>
                
                <button
                  onClick={() => setShowModal(true)}
                  className={`
                    bg-gradient-to-r from-success-500 to-success-600 
                    text-white font-semibold px-8 py-4 rounded-2xl 
                    shadow-glow border border-success-400/30
                    hover:from-success-400 hover:to-success-500 
                    hover:shadow-glow-lg hover:scale-105
                    active:scale-95 transform transition-all duration-300
                    font-display flex items-center space-x-3 mx-auto
                  `}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                  <span>Add Your First Application</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <Table jobs={jobs} getAllJobsData={getAllJobsData} />
              <div className="my-16 w-full flex items-center justify-center">
                <Pagination />
              </div>
            </>
          )}
        </div>

        <Drawer isOpen={isDrawerOpen} onClose={toggleDrawer} />
      </section>
   
    </>
  );
};

export default Dashboard;
