export const dynamic = "force-dynamic";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/lib/data";
import { ArrowLeft, ExternalLink, Code2 as Github, Calendar, User, Tag } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title + " — Alex Rivera",
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const otherProjects = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white pt-24 pb-20">
      {/* Back link */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-indigo-400 transition-colors duration-200 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform duration-200" />
          Back to Projects
        </Link>
      </div>

      {/* Hero image */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-video">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/80 via-transparent to-transparent" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {project.featured && (
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300">
                Featured Project
              </span>
            )}
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-white/50">
              {project.year}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            {project.title}
          </h1>
          <p className="text-xl text-white/60 leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Meta row */}
          <div className="flex flex-wrap gap-4 mb-6 text-sm text-white/50">
            <div className="flex items-center gap-1.5">
              <User size={14} className="text-indigo-400" />
              <span>{project.role}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar size={14} className="text-indigo-400" />
              <span>{project.year}</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-colors duration-200"
            >
              <ExternalLink size={15} />
              Live Demo
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold rounded-xl border border-white/10 hover:border-white/20 transition-all duration-200"
            >
              <Github size={15} />
              View Source
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mb-10" />

        {/* Content grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Main content */}
          <div className="md:col-span-2 space-y-8">
            <div>
              <h2 className="text-xl font-bold text-white mb-3">Overview</h2>
              <p className="text-white/65 leading-relaxed text-base">
                {project.longDescription}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">Challenges</h2>
              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10">
                <p className="text-white/65 leading-relaxed text-sm">
                  {project.challenges}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">Outcomes</h2>
              <div className="p-5 rounded-xl bg-indigo-500/5 border border-indigo-500/20">
                <p className="text-white/65 leading-relaxed text-sm">
                  {project.outcomes}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10">
              <h3 className="text-sm font-semibold text-white/50 uppercase tracking-widest mb-4">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300"
                  >
                    <Tag size={9} />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10">
              <h3 className="text-sm font-semibold text-white/50 uppercase tracking-widest mb-4">
                Project Info
              </h3>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-white/40 mb-0.5">Role</dt>
                  <dd className="text-white font-medium">{project.role}</dd>
                </div>
                <div>
                  <dt className="text-white/40 mb-0.5">Year</dt>
                  <dd className="text-white font-medium">{project.year}</dd>
                </div>
                <div>
                  <dt className="text-white/40 mb-0.5">Status</dt>
                  <dd className="flex items-center gap-1.5 text-green-400 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                    Live
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Other projects */}
        <div className="border-t border-white/10 pt-12">
          <h2 className="text-2xl font-bold text-white mb-6">Other Projects</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {otherProjects.map((p) => (
              <Link
                key={p.slug}
                href={"/projects/" + p.slug}
                className="group p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all duration-200"
              >
                <div className="aspect-video rounded-lg overflow-hidden mb-3">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors mb-1">
                  {p.title}
                </h3>
                <p className="text-xs text-white/40 line-clamp-2">{p.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
