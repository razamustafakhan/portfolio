import React, { useState } from "react";
import axios from "axios";
import AdminLayout from "../../../layouts/AdminLayout";

import {
  FaPlus,
  FaGithub,
  FaExternalLinkAlt,
  FaCode,
  FaImage,
} from "react-icons/fa";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const initialFormData = {
  title: "",
  subTitle: "",
  description: "",
  category: "Full Stack",
  technologies: "",
  githubUrl: "",
  liveUrl: "",
  featured: false,
  status: "Published",
};

const Createproject = () => {
  const [formData, setFormData] = useState(initialFormData);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Create Project API Request
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      // Data according to Project model
      const projectData = {
        title: formData.title.trim(),
        subTitle: formData.subTitle.trim(),
        description: formData.description.trim(),
        category: formData.category,
        technologies: formData.technologies.trim(),
        githubUrl: formData.githubUrl.trim(),
        liveUrl: formData.liveUrl.trim(),
        featured: formData.featured,
        status: formData.status,
      };

      // POST API Request
      const response = await axios.post(
        `http://localhost:5000/api/projects/create-project`,
        projectData,
      );
      console.log(response);
      if (response.data.success) {
        setMessage(response.data.message);

        // Reset form after successful creation
        setFormData(initialFormData);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Something went wrong while creating project",
      );
    } finally {
      setLoading(false);
    }
  };

  // Reset Form
  const handleReset = () => {
    setFormData(initialFormData);
    setMessage("");
    setError("");
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-slate-50 p-5 md:p-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 text-rose-500 text-sm font-semibold mb-2">
                <FaCode />
                <span>PROJECT MANAGEMENT</span>
              </div>

              <h1 className="text-3xl font-bold text-slate-900">
                Create Project
              </h1>

              <p className="text-slate-500 mt-2">
                Add a new project to your portfolio.
              </p>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-500 flex items-center justify-center">
              <FaPlus className="text-2xl" />
            </div>
          </div>

          {/* Project Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900">
                  Basic Information
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Enter your project title and description.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Title */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Project Title *
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter project title"
                    required
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-100 transition"
                  />
                </div>

                {/* Subtitle */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Project Subtitle
                  </label>

                  <input
                    type="text"
                    name="subTitle"
                    value={formData.subTitle}
                    onChange={handleChange}
                    placeholder="Enter project subtitle"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-100 transition"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Category *
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-100 transition bg-white"
                  >
                    <option value="Full Stack">Full Stack</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Mobile App">Mobile App</option>
                    <option value="UI/UX">UI/UX</option>
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Project Status
                  </label>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-100 transition bg-white"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Project Description *
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Explain what your project does..."
                    rows="5"
                    required
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none resize-y focus:border-rose-500 focus:ring-4 focus:ring-rose-100 transition"
                  />
                </div>
              </div>
            </div>

            {/* Technologies */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
              <h2 className="text-xl font-bold text-slate-900">Technologies</h2>

              <p className="text-sm text-slate-500 mt-1 mb-6">
                Add technologies separated by commas.
              </p>

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Tech Stack *
              </label>

              <input
                type="text"
                name="technologies"
                value={formData.technologies}
                onChange={handleChange}
                placeholder="React, Node.js, Express, MongoDB"
                required
                className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-100 transition"
              />

              <p className="text-xs text-slate-400 mt-2">
                Example: React, JavaScript, CSS, Node.js
              </p>
            </div>

            {/* Project Links */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                Project Links
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Github */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <FaGithub />
                    GitHub Repository
                  </label>

                  <input
                    type="url"
                    name="githubUrl"
                    value={formData.githubUrl}
                    onChange={handleChange}
                    placeholder="https://github.com/username/project"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-100 transition"
                  />
                </div>

                {/* Live URL */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <FaExternalLinkAlt />
                    Live Demo URL
                  </label>

                  <input
                    type="url"
                    name="liveUrl"
                    value={formData.liveUrl}
                    onChange={handleChange}
                    placeholder="https://yourproject.com"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-100 transition"
                  />
                </div>
              </div>
            </div>

            {/* Featured Project */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
              <label className="flex items-center gap-4 cursor-pointer">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleChange}
                  className="w-5 h-5 accent-rose-500"
                />

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Featured Project
                  </h3>

                  <p className="text-sm text-slate-500">
                    Display this project prominently in your portfolio.
                  </p>
                </div>
              </label>
            </div>

            {/* Success Message */}
            {message && (
              <div className="p-4 rounded-xl bg-green-50 text-green-700 border border-green-200">
                {message}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="p-4 rounded-xl bg-red-50 text-red-700 border border-red-200">
                {error}
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-end gap-3">
              <button
                type="button"
                onClick={handleReset}
                disabled={loading}
                className="px-6 py-3 rounded-xl border border-slate-300 text-slate-600 font-semibold hover:bg-slate-100 transition disabled:opacity-50"
              >
                Reset Form
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-rose-500 text-white font-semibold hover:bg-rose-600 shadow-lg shadow-rose-500/20 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <FaPlus />

                {loading ? "Creating Project..." : "Create Project"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Createproject;
