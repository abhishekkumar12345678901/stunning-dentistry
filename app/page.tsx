"use client";

import { useState, useEffect } from "react";
import {
  Calendar,
  Users,
  FileText,
  Search,
  Camera,
  Trophy,
  Bell,
  Plus,
  Star,
  Clock,
  TrendingUp,
  Heart,
  Zap,
  Gift,
  Award,
  Target,
  Activity,
  CheckCircle,
  Smile,
  MapPin,
  User,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const DentalDashboard = () => {
  const [doctorName] = useState("Dr. Sarah Williams");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isBirthday] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dashboardStats = {
    totalScore: 2450,
    level: 12,
    streak: 7,
    appointmentsToday: 8,
    completedYesterday: 3,
    patientSatisfaction: 98,
    newPatients: 3,
  };

  const dashboardCards = [
    {
      id: "appointments",
      title: "Appointments",
      icon: Calendar,
      count: "8",
      subtitle: "today",
      detail: "2 urgent",
      color: "bg-gradient-to-br from-orange-400 to-red-500",
      bgColor: "bg-orange-50",
      textColor: "text-orange-800",
      badge: { text: "+2 waiting", type: "success" },
      stats: "On-time: 100%",
    },
    {
      id: "patients",
      title: "Patients",
      icon: Users,
      count: "247",
      subtitle: "total",
      detail: "3 new today",
      color: "bg-gradient-to-br from-yellow-400 to-orange-500",
      bgColor: "bg-yellow-50",
      textColor: "text-yellow-800",
      badge: { text: "98% Success Rate", type: "success" },
      stats: "Active: 189",
    },
    {
      id: "treatments",
      title: "Treatment Plans",
      icon: FileText,
      count: "15",
      subtitle: "active",
      detail: "3 completed",
      color: "bg-gradient-to-br from-pink-400 to-red-500",
      bgColor: "bg-pink-50",
      textColor: "text-pink-800",
      badge: { text: "On Going", type: "premium" },
      stats: "92% completion",
    },
    {
      id: "diagnosis",
      title: "Diagnosis",
      icon: Search,
      count: "4",
      subtitle: "pending",
      detail: "12 this week",
      color: "bg-gradient-to-br from-purple-400 to-pink-500",
      bgColor: "bg-purple-50",
      textColor: "text-purple-800",
      badge: { text: "95% accuracy", type: "warning" },
      stats: "Avg time: 8min",
    },
    {
      id: "images",
      title: "Images & Scans",
      icon: Camera,
      count: "23",
      subtitle: "new",
      detail: "X-rays, 3D scans",
      color: "bg-gradient-to-br from-blue-400 to-purple-500",
      bgColor: "bg-blue-50",
      textColor: "text-blue-800",
      badge: { text: "AI Analysis", type: "info" },
      stats: "156 total",
    },
    {
      id: "achievements",
      title: "Lab Work",
      icon: Plus,
      count: "3",
      subtitle: "Cases",
      detail: "pending",
      color: "bg-gradient-to-br from-amber-400 to-yellow-500",
      bgColor: "bg-amber-50",
      textColor: "text-amber-800",
      badge: { text: "Due Soon", type: "gold" },
      stats: "Next: 550 pts",
    },
  ];

  const quickActions = [
    {
      title: "Mark Attendance",
      icon: Plus,
      color: "from-orange-400 to-red-500",
    },
    {
      title: "New Treatment",
      icon: FileText,
      color: "from-yellow-400 to-orange-500",
    },
    { title: "Upload Image", icon: Camera, color: "from-pink-400 to-red-500" },
    {
      title: "Schedule Extra",
      icon: Calendar,
      color: "from-purple-400 to-pink-500",
    },
  ];

  const categories = [
    { name: "Leaves", icon: CheckCircle, color: "from-green-400 to-green-600" },
    { name: "Policies", icon: Users, color: "from-purple-400 to-purple-600" },
    { name: "SOP's", icon: Activity, color: "from-blue-400 to-blue-600" },
    { name: "Follow-up", icon: Clock, color: "from-orange-400 to-orange-600" },
    { name: "Emergency ", icon: Zap, color: "from-red-400 to-red-600" },
  ];

  return (
    <div className="min-h-screen bg-[#FBF6EA]">
      {/* Header Section - Blinkit Style */}
      <div className="bg-gradient-to-r from-[#F3B100] via-[#ffeecaa5] to-[#F3B100] text-[#92761E] relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16"></div>

        <div className="relative z-10 px-4 py-6">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-[#92761E] font-bold text-lg border-2 border-white/30">
                  {doctorName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></div>
              </div>
              <div>
                <div className="text-sm opacity-90">Good Morning</div>
                <h1 className="text-xl font-bold">
                  Hi {doctorName.split(" ")[1]} 👋
                  {isBirthday && " 🎉"}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-[#7A5A1F]" />
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="relative text-[#7A5A1F] hover:bg-white/20"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
              </Button>
            </div>
          </div>

          {/* Delivery info style */}
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">Clinic - South Delhi Center</span>
          </div>

          {/* Stats row */}
          <div className="flex gap-6">
            <div className="text-center">
              <div className="text-lg font-bold">
                {dashboardStats.totalScore}
              </div>
              <div className="text-xs opacity-90">Points</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold">Orthodontics </div>
              <div className="text-xs opacity-90">Expert</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold">
                {dashboardStats.streak} 🔥
              </div>
              <div className="text-xs opacity-90">Streak</div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 max-w-7xl mx-auto">
        {/* Main Dashboard Cards - Blinkit Product Card Style */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {dashboardCards.map((card) => {
            const IconComponent = card.icon;
            return (
              <Card
                key={card.id}
                className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-0 bg-white overflow-hidden"
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div
                      className={`w-10 h-10 ${card.color} rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500">
                        {card.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="mb-2">
                    <h3 className="text-sm font-semibold text-gray-800 mb-1">
                      {card.title}
                    </h3>
                    <div className="text-2xl font-bold text-gray-900">
                      {card.count}
                    </div>
                    <div className="text-xs text-gray-600">{card.detail}</div>
                  </div>

                  <div
                    className={`inline-block px-2 py-1 ${card.bgColor} ${card.textColor} rounded-full text-xs font-medium`}
                  >
                    {card.badge.text}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Today's Highlights - Blinkit Banner Style */}
        <Card className="mb-6 border-0 bg-gradient-to-r from-orange-400 via-yellow-400 to-red-500 text-white overflow-hidden">
          <CardContent className="p-4 relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-12 translate-x-12"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold mb-1">
                    🎯 Today's Progress
                  </h3>
                  <p className="text-sm opacity-90">
                    You completed {dashboardStats.completedYesterday} procedures
                    today!
                  </p>
                  <div className="flex gap-3 mt-2">
                    <div className="bg-white/20 rounded-lg px-3 py-1">
                      <span className="text-xs font-medium">+320 Points</span>
                    </div>
                    <div className="bg-white/20 rounded-lg px-3 py-1">
                      <span className="text-xs font-medium">
                        Perfect Day ⭐
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl">🏆</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions - Blinkit Style Grid */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const IconComponent = action.icon;
              return (
                <Card
                  key={index}
                  className="border-0 bg-white hover:shadow-md transition-all duration-300 cursor-pointer group"
                >
                  <CardContent className="p-4 text-center">
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-2xl flex items-center justify-center text-white mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-medium text-gray-800">
                      {action.title}
                    </span>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Recent Activity - Blinkit List Style */}
        <Card className="border-0 bg-white">
          <CardContent className="p-4">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Recent Achievements
            </h3>
            <div className="space-y-3">
              {[
                {
                  text: "Perfect Week Streak! 7 days",
                  points: 100,
                  time: "2h ago",
                  icon: "⚡",
                },
                // { text: "Root Canal Master", points: 250, time: "Yesterday", icon: "🏆" },
                {
                  text: "Patient Satisfaction 5★",
                  points: 50,
                  time: "Yesterday",
                  icon: "⭐",
                },
                {
                  text: "Completed 6 procedures",
                  points: 120,
                  time: "Yesterday",
                  icon: "💯",
                },
              ].map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{achievement.icon}</div>
                    <div>
                      <div className="font-medium text-gray-800 text-sm">
                        {achievement.text}
                      </div>
                      <div className="text-xs text-gray-500">
                        {achievement.time}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-orange-600 text-sm">
                      +{achievement.points}
                    </div>
                    <div className="text-xs text-gray-500">points</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Categories - Blinkit Style */}
        <div className="mt-6">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div key={index} className="flex-shrink-0">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex flex-col items-center justify-center gap-1 border border-gray-100">
                    <div
                      className={`w-8 h-8 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center`}
                    >
                      <IconComponent className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-xs text-center mt-1 text-gray-600 font-medium">
                    {category.name}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DentalDashboard;
