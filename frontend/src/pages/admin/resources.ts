import { SERVICE_ICONS } from '@/components/ui/Icon';
import { EMPLOYMENT_LABEL, WORK_MODE_LABEL } from '@/data/company';
import type { Role } from '@/types';

export type FieldType =
  | 'text'
  | 'textarea'
  | 'markdown'
  | 'select'
  | 'boolean'
  | 'number'
  | 'date'
  | 'image'
  | 'images'
  | 'list'
  | 'tags'
  | 'items'
  | 'faqs'
  | 'url';

export interface FieldDef {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  hint?: string;
  options?: { value: string; label: string }[];
  /** Spans both columns of the form grid */
  wide?: boolean;
}

export interface ColumnDef {
  key: string;
  label: string;
  kind?: 'text' | 'status' | 'date' | 'image' | 'muted';
}

export interface ResourceConfig {
  key: string; // URL segment under /admin and /api/admin
  title: string;
  singular: string;
  description: string;
  roles: Role[];
  columns: ColumnDef[];
  fields: FieldDef[];
  filters?: { name: string; label: string }[];
  publicPath?: (item: Record<string, unknown>) => string | null;
}

const toOptions = (map: Record<string, string>) => Object.entries(map).map(([value, label]) => ({ value, label }));

export const RESOURCES: ResourceConfig[] = [
  {
    key: 'jobs',
    title: 'Job openings',
    singular: 'job opening',
    description: 'Create and publish positions shown on the careers page.',
    roles: ['ADMIN', 'HR'],
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'department', label: 'Department', kind: 'muted' },
      { key: 'location', label: 'Location', kind: 'muted' },
      { key: 'isPublished', label: 'Status', kind: 'status' },
      { key: 'deadline', label: 'Deadline', kind: 'date' },
    ],
    filters: [{ name: 'isPublished', label: 'Published' }],
    publicPath: (j) => (j.isPublished ? `/careers/jobs/${j.slug}` : null),
    fields: [
      { name: 'title', label: 'Job title', type: 'text', required: true },
      { name: 'department', label: 'Department', type: 'text', required: true, hint: 'e.g. Engineering, Design' },
      { name: 'location', label: 'Location', type: 'text', required: true },
      { name: 'workMode', label: 'Work mode', type: 'select', options: toOptions(WORK_MODE_LABEL) },
      { name: 'employmentType', label: 'Employment type', type: 'select', options: toOptions(EMPLOYMENT_LABEL) },
      { name: 'experience', label: 'Experience required', type: 'text', required: true, hint: 'e.g. 2–4 years' },
      { name: 'salaryRange', label: 'Salary range', type: 'text', hint: 'Optional — shown only if provided' },
      { name: 'deadline', label: 'Application deadline', type: 'date' },
      { name: 'summary', label: 'Short summary', type: 'textarea', required: true, wide: true },
      { name: 'description', label: 'Job description', type: 'markdown', required: true, wide: true },
      { name: 'responsibilities', label: 'Responsibilities', type: 'list', wide: true, hint: 'One per line' },
      { name: 'skills', label: 'Required skills', type: 'list', wide: true, hint: 'One per line' },
      { name: 'qualifications', label: 'Qualifications', type: 'list', wide: true, hint: 'One per line' },
      { name: 'slug', label: 'URL slug', type: 'text', hint: 'Leave empty to generate from the title' },
      { name: 'isPublished', label: 'Published on careers page', type: 'boolean' },
    ],
  },
  {
    key: 'services',
    title: 'Services',
    singular: 'service',
    description: 'Service cards and detail pages.',
    roles: ['ADMIN', 'EDITOR'],
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'tagline', label: 'Tagline', kind: 'muted' },
      { key: 'order', label: 'Order', kind: 'muted' },
      { key: 'isPublished', label: 'Status', kind: 'status' },
    ],
    publicPath: (s) => (s.isPublished ? `/services/${s.slug}` : null),
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'icon', label: 'Icon', type: 'select', required: true, options: Object.keys(SERVICE_ICONS).map((k) => ({ value: k, label: k })) },
      { name: 'tagline', label: 'Tagline', type: 'text', required: true, wide: true },
      { name: 'summary', label: 'Card summary', type: 'textarea', required: true, wide: true },
      { name: 'overview', label: 'Overview', type: 'markdown', required: true, wide: true },
      { name: 'image', label: 'Hero image', type: 'image', wide: true },
      { name: 'features', label: 'Key features', type: 'items', wide: true },
      { name: 'benefits', label: 'Business benefits', type: 'items', wide: true },
      { name: 'process', label: 'Development process', type: 'items', wide: true },
      { name: 'technologies', label: 'Technologies', type: 'tags', wide: true, hint: 'Comma separated' },
      { name: 'faqs', label: 'FAQs', type: 'faqs', wide: true },
      { name: 'order', label: 'Display order', type: 'number' },
      { name: 'slug', label: 'URL slug', type: 'text', hint: 'Leave empty to generate from the title' },
      { name: 'isPublished', label: 'Published', type: 'boolean' },
    ],
  },
  {
    key: 'projects',
    title: 'Portfolio projects',
    singular: 'project',
    description: 'Only add real projects you have permission to show.',
    roles: ['ADMIN', 'EDITOR'],
    columns: [
      { key: 'coverImage', label: '', kind: 'image' },
      { key: 'title', label: 'Title' },
      { key: 'category', label: 'Category', kind: 'muted' },
      { key: 'industry', label: 'Industry', kind: 'muted' },
      { key: 'isPublished', label: 'Status', kind: 'status' },
    ],
    filters: [
      { name: 'isPublished', label: 'Published' },
      { name: 'isFeatured', label: 'Featured' },
    ],
    publicPath: (p) => (p.isPublished ? `/portfolio/${p.slug}` : null),
    fields: [
      { name: 'title', label: 'Project name', type: 'text', required: true },
      { name: 'client', label: 'Client', type: 'text', hint: 'Only with the client’s permission' },
      { name: 'category', label: 'Category', type: 'text', required: true, hint: 'e.g. Web App, Mobile App, E-commerce' },
      { name: 'industry', label: 'Industry', type: 'text', required: true },
      { name: 'year', label: 'Year', type: 'number' },
      { name: 'liveUrl', label: 'Live URL', type: 'url' },
      { name: 'summary', label: 'Short description', type: 'textarea', required: true, wide: true },
      { name: 'coverImage', label: 'Cover image', type: 'image', required: true, wide: true },
      { name: 'description', label: 'Project description', type: 'markdown', required: true, wide: true },
      { name: 'challenge', label: 'The challenge', type: 'textarea', wide: true },
      { name: 'solution', label: 'Our solution', type: 'textarea', wide: true },
      { name: 'outcome', label: 'The outcome', type: 'textarea', wide: true, hint: 'Only verifiable results' },
      { name: 'technologies', label: 'Technologies', type: 'tags', wide: true, hint: 'Comma separated' },
      { name: 'services', label: 'Related services (slugs)', type: 'tags', wide: true, hint: 'e.g. website-development, ui-ux-design' },
      { name: 'gallery', label: 'Gallery', type: 'images', wide: true },
      { name: 'order', label: 'Display order', type: 'number' },
      { name: 'slug', label: 'URL slug', type: 'text', hint: 'Leave empty to generate from the name' },
      { name: 'isFeatured', label: 'Featured on home page', type: 'boolean' },
      { name: 'isPublished', label: 'Published', type: 'boolean' },
    ],
  },
  {
    key: 'blog',
    title: 'Blog posts',
    singular: 'post',
    description: 'Articles for the Insights section.',
    roles: ['ADMIN', 'EDITOR'],
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'category', label: 'Category', kind: 'muted' },
      { key: 'isPublished', label: 'Status', kind: 'status' },
      { key: 'publishedAt', label: 'Published', kind: 'date' },
    ],
    filters: [{ name: 'isPublished', label: 'Published' }],
    publicPath: (p) => (p.isPublished ? `/blog/${p.slug}` : null),
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true, wide: true },
      { name: 'category', label: 'Category', type: 'text', required: true },
      { name: 'authorName', label: 'Author', type: 'text', required: true },
      { name: 'excerpt', label: 'Excerpt', type: 'textarea', required: true, wide: true },
      { name: 'coverImage', label: 'Cover image', type: 'image', wide: true },
      { name: 'content', label: 'Content', type: 'markdown', required: true, wide: true, hint: 'Markdown: ## headings, **bold**, - lists, [links](https://…)' },
      { name: 'tags', label: 'Tags', type: 'tags', wide: true, hint: 'Comma separated' },
      { name: 'readMinutes', label: 'Read time (minutes)', type: 'number', hint: 'Leave empty to calculate' },
      { name: 'publishedAt', label: 'Publish date', type: 'date', hint: 'Defaults to today when published' },
      { name: 'slug', label: 'URL slug', type: 'text', hint: 'Leave empty to generate from the title' },
      { name: 'isPublished', label: 'Published', type: 'boolean' },
    ],
  },
  {
    key: 'testimonials',
    title: 'Testimonials',
    singular: 'testimonial',
    description: 'Only publish genuine feedback you have permission to share.',
    roles: ['ADMIN', 'EDITOR'],
    columns: [
      { key: 'clientName', label: 'Client' },
      { key: 'company', label: 'Company', kind: 'muted' },
      { key: 'isPublished', label: 'Status', kind: 'status' },
    ],
    filters: [{ name: 'isPublished', label: 'Published' }],
    fields: [
      { name: 'clientName', label: 'Client name', type: 'text', required: true },
      { name: 'designation', label: 'Designation', type: 'text', required: true },
      { name: 'company', label: 'Company', type: 'text', required: true },
      { name: 'rating', label: 'Rating (1–5)', type: 'number' },
      { name: 'feedback', label: 'Feedback', type: 'textarea', required: true, wide: true },
      { name: 'avatar', label: 'Photo', type: 'image', wide: true },
      { name: 'order', label: 'Display order', type: 'number' },
      { name: 'isPublished', label: 'Published', type: 'boolean' },
    ],
  },
  {
    key: 'team',
    title: 'Team members',
    singular: 'team member',
    description: 'People shown on the About page.',
    roles: ['ADMIN', 'EDITOR'],
    columns: [
      { key: 'photo', label: '', kind: 'image' },
      { key: 'name', label: 'Name' },
      { key: 'role', label: 'Role', kind: 'muted' },
      { key: 'isPublished', label: 'Status', kind: 'status' },
    ],
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'role', label: 'Role', type: 'text', required: true },
      { name: 'linkedinUrl', label: 'LinkedIn URL', type: 'url' },
      { name: 'order', label: 'Display order', type: 'number' },
      { name: 'bio', label: 'Short bio', type: 'textarea', wide: true },
      { name: 'photo', label: 'Photo', type: 'image', wide: true },
      { name: 'isPublished', label: 'Visible on website', type: 'boolean' },
    ],
  },
];
