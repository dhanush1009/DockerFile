import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Sparkles, Users, Briefcase, GraduationCap, Code } from "lucide-react";

// Use a runtime path for the hero image so the dev server doesn't fail before you add the file.
const heroStudent = "/src/assets/hero-student.png";

const Landing = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);
  const [hoveredRole, setHoveredRole] = useState(null);

  // Use runtime asset paths for role images so the page loads before you add files.
  const heroImage = "/src/assets/role-hero.png";
  const studentIcon = "/src/assets/student.png";
  const facultyIcon = "/src/assets/faculty.png";
  const industryIcon = "/src/assets/industry.png";
  const freelancerIcon = "/src/assets/freelancer.png";

  const roles = [
    { 
      id: "student", 
      label: "Student", 
      icon: studentIcon, 
      path: "/student",
      iconComponent: GraduationCap,
      description: "Access events, competitions, and mentorship",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      id: "faculty", 
      label: "Faculty", 
      icon: facultyIcon, 
      path: "/faculty",
      iconComponent: Users,
      description: "Organize events and mentor students",
      color: "from-purple-500 to-pink-500"
    },
    { 
      id: "industry", 
      label: "Industry Professional", 
      icon: industryIcon, 
      path: "/industry",
      iconComponent: Briefcase,
      description: "Post jobs and discover talent",
      color: "from-orange-500 to-red-500"
    },
    { 
      id: "freelancer", 
      label: "Freelancer", 
      icon: freelancerIcon, 
      path: "/freelancer",
      iconComponent: Code,
      description: "Find gigs and showcase your portfolio",
      color: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      <Navbar />
      
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left hero visual (large blob image) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative order-1 lg:order-1 flex items-center justify-center"
          >
            <div className="relative w-full max-w-md lg:max-w-none">
              {/* Glowing effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              
              {/* Main image with floating animation */}
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 2, 0, -2, 0]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  repeatType: "reverse",
                  ease: "easeInOut"
                }}
                className="relative z-10"
              >
                <div className="relative">
                  <img 
                    src={heroImage} 
                    alt="Hero" 
                    className="w-full h-auto object-contain drop-shadow-2xl" 
                  />
                  
                  {/* Floating badges */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute top-10 -right-4 bg-white rounded-2xl shadow-lg p-3 hidden md:block"
                  >
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-yellow-500" />
                      <span className="text-sm font-semibold">1000+ Events</span>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                    className="absolute bottom-10 -left-4 bg-white rounded-2xl shadow-lg p-3 hidden md:block"
                  >
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-500" />
                      <span className="text-sm font-semibold">50K+ Students</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: heading at top, then 2x2 grid */}
          <div className="order-2 lg:order-2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-100 to-pink-100 rounded-full px-4 py-2 mb-6">
                <Sparkles className="w-4 h-4 text-orange-500" />
                <span className="text-sm font-medium text-orange-700">Welcome to AllCollegeEvent</span>
              </div>
              
              <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl mb-4 leading-tight">
                <span className="text-gradient">Tell Us</span>
                <br />
                <span className="text-gray-900">Who You Are</span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-gray-600 mb-8 leading-relaxed">
                To personalize your experience and unlock amazing opportunities!
              </p>
            </motion.div>

            <div className="mt-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {roles.map((role, index) => {
                  const IconComponent = role.iconComponent;
                  return (
                    <motion.button
                      key={role.id}
                      onClick={() => {
                        setSelected(role.id);
                        navigate(role.path);
                      }}
                      onMouseEnter={() => setHoveredRole(role.id)}
                      onMouseLeave={() => setHoveredRole(null)}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className={`group relative w-full glass-effect rounded-3xl shadow-lg hover:shadow-2xl border-2 
                        ${selected === role.id ? 'border-orange-400' : 'border-transparent hover:border-orange-200'}
                        flex flex-col items-center justify-center py-8 px-6 overflow-hidden transition-all duration-300`}
                    >
                      {/* Background gradient on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${role.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                      
                      {/* Icon */}
                      <div className="relative z-10 mb-4">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${role.color} p-0.5 transform group-hover:scale-110 transition-transform duration-300`}>
                          <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center">
                            <IconComponent className={`w-8 h-8 bg-gradient-to-br ${role.color} bg-clip-text text-transparent`} />
                          </div>
                        </div>
                      </div>
                      
                      {/* Text */}
                      <h3 className="relative z-10 text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                        {role.label}
                      </h3>
                      
                      <p className="relative z-10 text-sm text-gray-500 text-center group-hover:text-gray-700 transition-colors">
                        {role.description}
                      </p>
                      
                      {/* Selected indicator */}
                      {selected === role.id && (
                        <motion.div
                          layoutId="selected"
                          className="absolute inset-0 border-2 border-orange-500 rounded-3xl"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Landing;
