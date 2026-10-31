import { Link } from 'react-router-dom';
import { ArrowUpRight, Briefcase, Clock, MapPin } from 'lucide-react';
import { EMPLOYMENT_LABEL, WORK_MODE_LABEL } from '@/data/company';
import type { BlogCard as BlogCardT, JobCard as JobCardT, ProjectCard as ProjectCardT } from '@/types';
import { cn } from '@/utils/cn';
import { formatDate } from '@/utils/format';
import { Tag } from '../ui/Misc';
import { SmartImage } from '../ui/SmartImage';

export function ProjectCard({ project, className, large }: { project: ProjectCardT; className?: string; large?: boolean }) {
  return (
    <Link to={`/portfolio/${project.slug}`} className={cn('group block', className)}>
      <div className="relative overflow-hidden rounded-xl">
        <SmartImage
          src={project.coverImage}
          alt={`${project.title} — project preview`}
          sizes="(min-width: 1024px) 50vw, 100vw"
          wrapperClassName={large ? 'aspect-[16/10]' : 'aspect-[4/3]'}
          className="group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 left-4 rounded-md bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">{project.category}</span>
        <span className="absolute right-4 bottom-4 flex size-12 translate-y-3 items-center justify-center rounded-full bg-white text-primary opacity-0 shadow-lift transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-5" aria-hidden />
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="text-sm text-muted">
            {project.industry}
            {project.year ? ` · ${project.year}` : ''}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-ink transition-colors group-hover:text-primary sm:text-2xl">{project.title}</h3>
          <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">{project.summary}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.technologies.slice(0, 4).map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
        View Project <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      </span>
    </Link>
  );
}

export function BlogCard({ post, className }: { post: BlogCardT; className?: string }) {
  return (
    <article className={cn('group relative flex flex-col', className)}>
      {post.coverImage && (
        <SmartImage src={post.coverImage} alt="" sizes="(min-width: 1024px) 33vw, 100vw" wrapperClassName="aspect-[16/10] rounded-xl" className="group-hover:scale-[1.04]" />
      )}
      <div className="mt-5 flex items-center gap-3 text-[13px] text-muted">
        <span className="font-semibold text-primary">{post.category}</span>
        <span aria-hidden>·</span>
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        <span aria-hidden>·</span>
        <span>{post.readMinutes} min read</span>
      </div>
      <h3 className="mt-2 font-display text-xl leading-snug font-bold text-ink">
        <Link to={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-primary">
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-muted">{post.excerpt}</p>
    </article>
  );
}

export function JobCard({ job }: { job: JobCardT }) {
  return (
    <article className="group relative grid gap-4 rounded-xl border border-line bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-primary/30 hover:shadow-lift md:grid-cols-12 md:items-center md:p-8">
      <div className="md:col-span-7">
        <p className="eyebrow text-electric">{job.department}</p>
        <h3 className="mt-2 font-display text-xl font-bold text-ink sm:text-2xl">
          <Link to={`/careers/jobs/${job.slug}`} className="after:absolute after:inset-0">
            {job.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[15px] text-muted">{job.summary}</p>
      </div>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink/75 md:col-span-4">
        <li className="flex items-center gap-1.5"><MapPin className="size-4 text-muted" aria-hidden />{job.location} · {WORK_MODE_LABEL[job.workMode]}</li>
        <li className="flex items-center gap-1.5"><Briefcase className="size-4 text-muted" aria-hidden />{EMPLOYMENT_LABEL[job.employmentType]}</li>
        <li className="flex items-center gap-1.5"><Clock className="size-4 text-muted" aria-hidden />{job.experience}</li>
      </ul>
      <div className="flex md:col-span-1 md:justify-end">
        <span className="flex size-12 items-center justify-center rounded-full border border-line text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
          <ArrowUpRight className="size-5" aria-hidden />
        </span>
      </div>
    </article>
  );
}
