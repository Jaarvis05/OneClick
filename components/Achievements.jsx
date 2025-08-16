"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaUsers, FaSmile, FaAward, FaCalendarCheck } from "react-icons/fa";

const stats = [
  {
    icon: <FaCalendarCheck className="text-3xl text-[#b76e79]" />,
    title: "500+ Events Completed",
    desc: "Successfully executed across weddings, parties, and corporate occasions.",
  },
  {
    icon: <FaSmile className="text-3xl text-[#b76e79]" />,
    title: "100% Happy Clients",
    desc: "Our client-first approach ensures smiles every time.",
  },
  {
    icon: <FaAward className="text-3xl text-[#b76e79]" />,
    title: "Top Event Decorators in Bangalore",
    desc: "Recognized for creativity and dedication in the local events space.",
  },
  {
    icon: <FaUsers className="text-3xl text-[#b76e79]" />,
    title: "Team of 50+ Experts",
    desc: "From planners to decorators, we’re a passionate group of professionals.",
  },
];

export default function AchievementsSection() {
  return (
    <section className="bg-[#fff4f6] py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-pink-500 mb-4"
        >
          Our Achievements
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-gray-700 max-w-2xl mx-auto mb-12"
        >
          OneClick Events has built a trusted name in the event industry with
          dedication, elegance, and exceptional service.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl border border-[#f0dada] shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h4 className="text-lg font-semibold text-pink-500 mb-2">
                {item.title}
              </h4>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
