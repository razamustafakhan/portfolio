import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaArrowLeft,
  FaGithub,
  FaExternalLinkAlt,
  FaCode,
  FaCalendarAlt,
  FaLayerGroup,
} from "react-icons/fa";

import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiJavascript,
  SiNextdotjs,
  SiTypescript,
} from "react-icons/si";

import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const Projectdetails = () => {
  const { id } = useParams();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Technology icon mapping
  const technologyIcons = {
    React: <SiReact />,
    "React.js": <SiReact />,
    Node: <SiNodedotjs />,
    "Node.js": <SiNodedotjs />,
    Express: <SiExpress />,
    "Express.js": <SiExpress />,
    MongoDB: <SiMongodb />,
    "MongoDB Atlas": <SiMongodb />,
    "Tailwind CSS": <SiTailwindcss />,
    JavaScript: <SiJavascript />,
    "Next.js": <SiNextdotjs />,
    TypeScript: <SiTypescript />,
  };

  // Convert technologies string into an array
  const getTechnologies = (technologies) => {
    if (!technologies) return [];

    if (Array.isArray(technologies)) {
      return technologies
        .map((technology) =>
          typeof technology === "string"
            ? technology.trim()
            : technology?.name?.trim(),
        )
        .filter(Boolean);
    }

    return technologies
      .split(",")
      .map((technology) => technology.trim())
      .filter(Boolean);
  };

  // Format project creation date
  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // Fetch single project by ID
  useEffect(() => {
    const controller = new AbortController();

    const getProject = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/projects/${id}`, {
          signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.message || "Unable to fetch project details.");
        }

        setProject(data?.data || null);

        if (!data?.data) {
          setError("Project not found.");
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Project details error:", error);
          setError(error.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    getProject();

    return () => controller.abort();
  }, [id]);

  const technologies = getTechnologies(project?.technologies);

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen overflow-hidden bg-[#fafafa]">
        {/* Background Decorations */}

        <div className="pointer-events-none absolute left-[-180px] top-[100px] h-[450px] w-[450px] rounded-full bg-rose-200/30 blur-[120px]" />

        <div className="pointer-events-none absolute right-[-180px] top-[500px] h-[500px] w-[500px] rounded-full bg-pink-200/30 blur-[140px]" />

        <section className="relative px-6 pb-24 pt-28 lg:px-8 lg:pt-36">
          <div className="mx-auto max-w-6xl">
            {/* Back Button */}

            <Link
              to="/projects"
              className="mb-10 inline-flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-rose-200 hover:text-rose-600"
            >
              <FaArrowLeft />
              Back to Projects
            </Link>

            {/* Loading */}

            {loading ? (
              <div className="animate-pulse">
                <div className="h-[350px] rounded-[30px] bg-gray-200" />

                <div className="mt-10 space-y-5">
                  <div className="h-8 w-1/2 rounded bg-gray-200" />
                  <div className="h-5 w-3/4 rounded bg-gray-200" />
                  <div className="h-32 rounded bg-gray-200" />
                </div>
              </div>
            ) : error ? (
              <div className="rounded-[30px] border border-gray-200 bg-white p-12 text-center shadow-sm">
                <FaCode className="mx-auto mb-5 text-5xl text-rose-500" />

                <h1 className="text-2xl font-bold text-gray-900">
                  {error === "Project not found."
                    ? "Project Not Found"
                    : "Unable to Load Project"}
                </h1>

                <p className="mt-3 text-gray-500">{error}</p>

                <Link
                  to="/projects"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white transition hover:bg-rose-600"
                >
                  <FaArrowLeft />
                  Back to Projects
                </Link>
              </div>
            ) : (
              project && (
                <>
                  {/* =========================================
                    PROJECT HERO
                ========================================== */}

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="relative flex min-h-[380px] items-end overflow-hidden rounded-[30px] bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-600 p-8 shadow-xl shadow-rose-200/40 sm:p-12"
                  >
                    <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border-[40px] border-white/10" />

                    <div className="absolute -bottom-28 right-40 h-80 w-80 rounded-full border-[50px] border-white/10" />

                    <FaCode className="absolute right-10 top-10 text-8xl text-white/10 sm:text-9xl" />

                    <div className="relative z-10 max-w-3xl">
                      <span className="inline-flex rounded-full border border-white/30 bg-white/20 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                        {project.category || "Web Application"}
                      </span>

                      <h1 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
                        {project.title}
                      </h1>

                      {project.subTitle && (
                        <p className="mt-4 text-lg leading-8 text-white/85 sm:text-xl">
                          {project.subTitle}
                        </p>
                      )}

                      <div className="mt-8 flex flex-wrap gap-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3 font-bold text-gray-900 shadow-lg transition hover:-translate-y-1 hover:bg-gray-100"
                          >
                            <FaGithub className="text-lg" />
                            Source Code
                          </a>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 rounded-xl border border-white/40 bg-white/15 px-6 py-3 font-bold text-white backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/25"
                          >
                            <FaExternalLinkAlt />
                            Live Preview
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>

                  {/* =========================================
                    PROJECT INFORMATION
                ========================================== */}

                  <div className="mt-10 grid gap-8 lg:grid-cols-3">
                    {/* Main Content */}

                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className="space-y-8 lg:col-span-2"
                    >
                      {/* About Project */}

                      <div className="rounded-[28px] border border-gray-200 bg-white p-7 shadow-sm sm:p-9">
                        <div className="mb-6 flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-xl text-rose-500">
                            <FaCode />
                          </div>

                          <div>
                            <h2 className="text-xl font-bold text-gray-900">
                              About This Project
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                              Project overview and description
                            </p>
                          </div>
                        </div>

                        <p className="whitespace-pre-line text-base leading-8 text-gray-600">
                          {project.description ||
                            "No project description is available."}
                        </p>
                      </div>

                      {/* Technologies */}

                      <div className="rounded-[28px] border border-gray-200 bg-white p-7 shadow-sm sm:p-9">
                        <div className="mb-6 flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-xl text-rose-500">
                            <FaLayerGroup />
                          </div>

                          <div>
                            <h2 className="text-xl font-bold text-gray-900">
                              Technologies Used
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                              Tools and technologies used to build this project
                            </p>
                          </div>
                        </div>

                        {technologies.length > 0 ? (
                          <div className="flex flex-wrap gap-3">
                            {technologies.map((technology, index) => (
                              <div
                                key={index}
                                className="inline-flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                              >
                                <span className="text-lg text-rose-500">
                                  {technologyIcons[technology] || <FaCode />}
                                </span>

                                {technology}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-gray-500">
                            No technologies have been added.
                          </p>
                        )}
                      </div>
                    </motion.div>

                    {/* Sidebar Information */}

                    <motion.aside
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="space-y-6"
                    >
                      {/* Project Details */}

                      <div className="rounded-[28px] border border-gray-200 bg-white p-7 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900">
                          Project Information
                        </h3>

                        <div className="mt-6 space-y-6">
                          <div className="flex items-start gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
                              <FaLayerGroup />
                            </div>

                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Category
                              </p>

                              <p className="mt-1 font-semibold text-gray-800">
                                {project.category || "Not specified"}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
                              <FaCalendarAlt />
                            </div>

                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Created On
                              </p>

                              <p className="mt-1 font-semibold text-gray-800">
                                {formatDate(project.createdAt)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
                              <FaCode />
                            </div>

                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Project Status
                              </p>

                              <p className="mt-1 font-semibold text-gray-800">
                                {project.status || "Published"}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Project Links */}

                      <div className="rounded-[28px] border border-gray-200 bg-white p-7 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900">
                          Explore Project
                        </h3>

                        <div className="mt-5 space-y-3">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex w-full items-center justify-center gap-3 rounded-xl bg-gray-900 px-5 py-4 font-semibold text-white transition hover:bg-gray-800"
                            >
                              <FaGithub className="text-lg" />
                              GitHub Repository
                            </a>
                          )}

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex w-full items-center justify-center gap-3 rounded-xl bg-rose-500 px-5 py-4 font-semibold text-white shadow-lg shadow-rose-200 transition hover:bg-rose-600"
                            >
                              <FaExternalLinkAlt />
                              Visit Live Website
                            </a>
                          )}

                          {!project.githubUrl && !project.liveUrl && (
                            <p className="text-sm leading-6 text-gray-500">
                              No external project links are available.
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.aside>
                  </div>

                  {/* Back to Projects */}

                  <div className="mt-12 text-center">
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-7 py-4 font-bold text-gray-700 shadow-sm transition hover:-translate-y-1 hover:border-rose-200 hover:text-rose-600"
                    >
                      <FaArrowLeft />
                      Explore More Projects
                    </Link>
                  </div>
                </>
              )
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Projectdetails;
