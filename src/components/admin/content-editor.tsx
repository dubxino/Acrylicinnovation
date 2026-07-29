"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  projectCategories,
  type CmsProject,
  type CmsService,
  type SiteContent,
} from "@/lib/cms/schema";

type EditorTab = "general" | "home" | "about" | "services" | "projects";

const tabs: { id: EditorTab; label: string }[] = [
  { id: "general", label: "General" },
  { id: "home", label: "Homepage" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
];

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "tel" | "url";
  required?: boolean;
  hint?: string;
};

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  required = false,
  hint,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-neutral-800">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </label>
      {hint ? <p className="mt-1 text-xs text-neutral-500">{hint}</p> : null}
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-12 w-full border border-neutral-300 bg-white px-4 text-sm text-neutral-950"
      />
    </div>
  );
}
type TextAreaFieldProps = FieldProps & {
  rows?: number;
};

function TextAreaField({
  id,
  label,
  value,
  onChange,
  required = false,
  hint,
  rows = 5,
}: TextAreaFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-neutral-800">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </label>
      {hint ? <p className="mt-1 text-xs text-neutral-500">{hint}</p> : null}
      <textarea
        id={id}
        value={value}
        required={required}
        rows={rows}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full resize-y border border-neutral-300 bg-white px-4 py-3 text-sm leading-6 text-neutral-950"
      />
    </div>
  );
}

function SectionIntro({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="border-b border-line pb-6">
      <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
        {title}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-7 text-neutral-600">
        {description}
      </p>
    </div>
  );
}

function linesToList(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function ContentEditor({
  initialContent,
  editorEmail,
}: {
  initialContent: SiteContent;
  editorEmail: string;
}) {
  const router = useRouter();
  const [content, setContent] = useState(initialContent);
  const [activeTab, setActiveTab] = useState<EditorTab>("general");
  const [activeService, setActiveService] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [status, setStatus] = useState<
    { type: "success" | "error"; message: string } | undefined
  >();

  function updateGeneral<K extends keyof SiteContent["general"]>(
    key: K,
    value: SiteContent["general"][K],
  ) {
    setContent((current) => ({
      ...current,
      general: { ...current.general, [key]: value },
    }));
  }

  function updateHome<K extends keyof SiteContent["home"]>(
    key: K,
    value: SiteContent["home"][K],
  ) {
    setContent((current) => ({
      ...current,
      home: { ...current.home, [key]: value },
    }));
  }

  function updateAbout<K extends keyof SiteContent["about"]>(
    key: K,
    value: SiteContent["about"][K],
  ) {
    setContent((current) => ({
      ...current,
      about: { ...current.about, [key]: value },
    }));
  }

  function updateContact<K extends keyof SiteContent["contact"]>(
    key: K,
    value: SiteContent["contact"][K],
  ) {
    setContent((current) => ({
      ...current,
      contact: { ...current.contact, [key]: value },
    }));
  }

  function updateService<K extends keyof CmsService>(
    index: number,
    key: K,
    value: CmsService[K],
  ) {
    setContent((current) => ({
      ...current,
      services: current.services.map((service, serviceIndex) =>
        serviceIndex === index ? { ...service, [key]: value } : service,
      ),
    }));
  }

  function updateProject<K extends keyof CmsProject>(
    index: number,
    key: K,
    value: CmsProject[K],
  ) {
    setContent((current) => ({
      ...current,
      projects: current.projects.map((project, projectIndex) =>
        projectIndex === index ? { ...project, [key]: value } : project,
      ),
    }));
  }

  async function saveContent() {
    setIsSaving(true);
    setStatus(undefined);

    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const result = (await response.json()) as {
        error?: string;
        savedAt?: string;
      };

      if (!response.ok) {
        setStatus({
          type: "error",
          message: result.error || "The website content could not be saved.",
        });
        return;
      }

      setStatus({
        type: "success",
        message: "Changes saved and the public website has been refreshed.",
      });
    } catch {
      setStatus({
        type: "error",
        message: "Saving failed. Check your connection and try again.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function signOut() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.replace("/admin/login");
    router.refresh();
  }

  const selectedService = content.services[activeService];

  return (
    <div>
      <div className="flex flex-col justify-between gap-5 border-b border-line pb-7 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
            Content management
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-neutral-950 sm:text-4xl">
            Website editor
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Signed in as {editorEmail}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            target="_blank"
            className="inline-flex min-h-11 items-center border border-neutral-300 bg-white px-4 text-sm font-semibold text-neutral-800 hover:border-accent"
          >
            View website
          </Link>
          <button
            type="button"
            onClick={signOut}
            className="min-h-11 border border-neutral-300 bg-white px-4 text-sm font-semibold text-neutral-800 hover:border-accent"
          >
            Sign out
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-label="Editor sections">
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:sticky lg:top-28 lg:grid-cols-1">
            {tabs.map((tab) => (
              <li key={tab.id}>
                <button
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-current={activeTab === tab.id ? "page" : undefined}
                  className="min-h-11 w-full border border-line bg-white px-4 text-left text-sm font-semibold text-neutral-700 transition-colors hover:border-accent aria-[current=page]:border-neutral-950 aria-[current=page]:bg-neutral-950 aria-[current=page]:text-white"
                >
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 border border-line bg-white p-6 sm:p-8">
          {activeTab === "general" ? (
            <section className="space-y-7">
              <SectionIntro
                title="General details"
                description="These details appear on the contact page, footer, and business information across the website."
              />
              <div className="grid gap-6 md:grid-cols-2">
                <Field
                  id="company-name"
                  label="Legal company name"
                  value={content.general.companyName}
                  onChange={(value) => updateGeneral("companyName", value)}
                  required
                />
                <Field
                  id="short-name"
                  label="Short company name"
                  value={content.general.shortName}
                  onChange={(value) => updateGeneral("shortName", value)}
                  required
                />
              </div>
              <TextAreaField
                id="company-description"
                label="Company description"
                value={content.general.description}
                onChange={(value) => updateGeneral("description", value)}
                required
                rows={4}
              />
              <div className="grid gap-6 md:grid-cols-2">
                <Field
                  id="contact-email"
                  label="Public email"
                  type="email"
                  value={content.general.email}
                  onChange={(value) => updateGeneral("email", value)}
                  required
                />
                <Field
                  id="contact-phone"
                  label="Phone"
                  type="tel"
                  value={content.general.phone}
                  onChange={(value) => updateGeneral("phone", value)}
                />
                <Field
                  id="contact-whatsapp"
                  label="WhatsApp"
                  type="tel"
                  value={content.general.whatsapp}
                  onChange={(value) => updateGeneral("whatsapp", value)}
                />
                <Field
                  id="operating-hours"
                  label="Operating hours"
                  value={content.general.operatingHours}
                  onChange={(value) => updateGeneral("operatingHours", value)}
                />
              </div>
              <TextAreaField
                id="address"
                label="Address"
                value={content.general.address}
                onChange={(value) => updateGeneral("address", value)}
                rows={3}
              />
              <div className="grid gap-6 md:grid-cols-2">
                <Field
                  id="city"
                  label="City"
                  value={content.general.city}
                  onChange={(value) => updateGeneral("city", value)}
                  required
                />
                <Field
                  id="country"
                  label="Country"
                  value={content.general.country}
                  onChange={(value) => updateGeneral("country", value)}
                  required
                />
              </div>
              <div className="border-t border-line pt-7">
                <h3 className="text-lg font-semibold text-neutral-950">
                  Contact page heading
                </h3>
                <div className="mt-5 space-y-6">
                  <Field
                    id="contact-title"
                    label="Title"
                    value={content.contact.heroTitle}
                    onChange={(value) => updateContact("heroTitle", value)}
                    required
                  />
                  <TextAreaField
                    id="contact-description"
                    label="Description"
                    value={content.contact.heroDescription}
                    onChange={(value) =>
                      updateContact("heroDescription", value)
                    }
                    required
                  />
                </div>
              </div>
            </section>
          ) : null}

          {activeTab === "home" ? (
            <section className="space-y-7">
              <SectionIntro
                title="Homepage"
                description="Edit the primary message and the introductory copy shown near the top of the homepage."
              />
              <Field
                id="home-eyebrow"
                label="Eyebrow"
                value={content.home.eyebrow}
                onChange={(value) => updateHome("eyebrow", value)}
                required
              />
              <div className="grid gap-6 md:grid-cols-3">
                <Field
                  id="headline-start"
                  label="Headline opening"
                  value={content.home.headlineStart}
                  onChange={(value) => updateHome("headlineStart", value)}
                  required
                />
                <Field
                  id="headline-accent"
                  label="Highlighted words"
                  value={content.home.headlineAccent}
                  onChange={(value) => updateHome("headlineAccent", value)}
                  required
                />
                <Field
                  id="headline-end"
                  label="Headline ending"
                  value={content.home.headlineEnd}
                  onChange={(value) => updateHome("headlineEnd", value)}
                  required
                />
              </div>
              <TextAreaField
                id="home-description"
                label="Hero description"
                value={content.home.description}
                onChange={(value) => updateHome("description", value)}
                required
              />
              <div className="border-t border-line pt-7">
                <h3 className="text-lg font-semibold text-neutral-950">
                  Company introduction
                </h3>
                <div className="mt-5 space-y-6">
                  <Field
                    id="intro-eyebrow"
                    label="Eyebrow"
                    value={content.home.introEyebrow}
                    onChange={(value) => updateHome("introEyebrow", value)}
                    required
                  />
                  <Field
                    id="intro-title"
                    label="Title"
                    value={content.home.introTitle}
                    onChange={(value) => updateHome("introTitle", value)}
                    required
                  />
                  <TextAreaField
                    id="intro-description"
                    label="Description"
                    value={content.home.introDescription}
                    onChange={(value) => updateHome("introDescription", value)}
                    required
                  />
                </div>
              </div>
              <div className="grid gap-7 border-t border-line pt-7 md:grid-cols-2">
                <div className="space-y-5">
                  <h3 className="text-lg font-semibold text-neutral-950">
                    Services section
                  </h3>
                  <Field
                    id="services-section-title"
                    label="Title"
                    value={content.home.servicesTitle}
                    onChange={(value) => updateHome("servicesTitle", value)}
                    required
                  />
                  <TextAreaField
                    id="services-section-description"
                    label="Description"
                    value={content.home.servicesDescription}
                    onChange={(value) =>
                      updateHome("servicesDescription", value)
                    }
                    required
                  />
                </div>
                <div className="space-y-5">
                  <h3 className="text-lg font-semibold text-neutral-950">
                    Projects section
                  </h3>
                  <Field
                    id="projects-section-title"
                    label="Title"
                    value={content.home.projectsTitle}
                    onChange={(value) => updateHome("projectsTitle", value)}
                    required
                  />
                  <TextAreaField
                    id="projects-section-description"
                    label="Description"
                    value={content.home.projectsDescription}
                    onChange={(value) =>
                      updateHome("projectsDescription", value)
                    }
                    required
                  />
                </div>
              </div>
            </section>
          ) : null}

          {activeTab === "about" ? (
            <section className="space-y-7">
              <SectionIntro
                title="About page"
                description="Update the company overview, mission, and vision without changing the page layout."
              />
              <Field
                id="about-title"
                label="Page title"
                value={content.about.heroTitle}
                onChange={(value) => updateAbout("heroTitle", value)}
                required
              />
              <TextAreaField
                id="about-description"
                label="Page description"
                value={content.about.heroDescription}
                onChange={(value) => updateAbout("heroDescription", value)}
                required
              />
              <Field
                id="overview-title"
                label="Overview title"
                value={content.about.overviewTitle}
                onChange={(value) => updateAbout("overviewTitle", value)}
                required
              />
              <TextAreaField
                id="overview-paragraphs"
                label="Overview paragraphs"
                value={content.about.overviewParagraphs.join("\n\n")}
                onChange={(value) =>
                  updateAbout(
                    "overviewParagraphs",
                    value
                      .split(/\n\s*\n/)
                      .map((paragraph) => paragraph.trim())
                      .filter(Boolean),
                  )
                }
                hint="Separate paragraphs with a blank line."
                required
                rows={9}
              />
              <div className="grid gap-7 md:grid-cols-2">
                <TextAreaField
                  id="mission"
                  label="Mission"
                  value={content.about.mission}
                  onChange={(value) => updateAbout("mission", value)}
                  required
                  rows={7}
                />
                <TextAreaField
                  id="vision"
                  label="Vision"
                  value={content.about.vision}
                  onChange={(value) => updateAbout("vision", value)}
                  required
                  rows={7}
                />
              </div>
            </section>
          ) : null}

          {activeTab === "services" && selectedService ? (
            <section className="space-y-7">
              <SectionIntro
                title="Services"
                description="Choose a service, then update its public description, capabilities, applications, and search preview."
              />
              <div>
                <label
                  htmlFor="service-selector"
                  className="text-sm font-semibold text-neutral-800"
                >
                  Service
                </label>
                <select
                  id="service-selector"
                  value={activeService}
                  onChange={(event) =>
                    setActiveService(Number(event.target.value))
                  }
                  className="mt-2 min-h-12 w-full border border-neutral-300 bg-white px-4 text-sm text-neutral-950"
                >
                  {content.services.map((service, index) => (
                    <option key={service.slug} value={index}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <Field
                  id="service-title"
                  label="Service title"
                  value={selectedService.title}
                  onChange={(value) =>
                    updateService(activeService, "title", value)
                  }
                  required
                />
                <Field
                  id="service-slug"
                  label="URL slug"
                  value={selectedService.slug}
                  onChange={() => undefined}
                  hint="The URL is fixed to avoid broken links."
                  required
                />
              </div>
              <TextAreaField
                id="service-short-description"
                label="Short description"
                value={selectedService.shortDescription}
                onChange={(value) =>
                  updateService(activeService, "shortDescription", value)
                }
                required
              />
              <TextAreaField
                id="service-detailed-description"
                label="Detailed description"
                value={selectedService.detailedDescription}
                onChange={(value) =>
                  updateService(activeService, "detailedDescription", value)
                }
                required
                rows={8}
              />
              <div className="grid gap-7 md:grid-cols-3">
                <TextAreaField
                  id="service-industries"
                  label="Industries"
                  value={selectedService.industries.join("\n")}
                  onChange={(value) =>
                    updateService(
                      activeService,
                      "industries",
                      linesToList(value),
                    )
                  }
                  hint="One item per line."
                  required
                  rows={9}
                />
                <TextAreaField
                  id="service-capabilities"
                  label="Capabilities"
                  value={selectedService.capabilities.join("\n")}
                  onChange={(value) =>
                    updateService(
                      activeService,
                      "capabilities",
                      linesToList(value),
                    )
                  }
                  hint="One item per line."
                  required
                  rows={9}
                />
                <TextAreaField
                  id="service-applications"
                  label="Applications"
                  value={selectedService.applications.join("\n")}
                  onChange={(value) =>
                    updateService(
                      activeService,
                      "applications",
                      linesToList(value),
                    )
                  }
                  hint="One item per line."
                  required
                  rows={9}
                />
              </div>
              <div className="grid gap-6 border-t border-line pt-7 md:grid-cols-2">
                <Field
                  id="service-seo-title"
                  label="SEO title"
                  value={selectedService.seoTitle}
                  onChange={(value) =>
                    updateService(activeService, "seoTitle", value)
                  }
                  required
                />
                <TextAreaField
                  id="service-seo-description"
                  label="SEO description"
                  value={selectedService.seoDescription}
                  onChange={(value) =>
                    updateService(activeService, "seoDescription", value)
                  }
                  required
                  rows={4}
                />
              </div>
            </section>
          ) : null}

          {activeTab === "projects" ? (
            <section className="space-y-7">
              <SectionIntro
                title="Projects"
                description="Add, remove, and update gallery entries. Images can use an HTTPS URL or a file path already included in the website."
              />
              {content.projects.map((project, index) => (
                <article
                  key={project.id}
                  className="space-y-5 border border-line bg-background p-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-semibold text-neutral-950">
                      Project {index + 1}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setContent((current) => ({
                          ...current,
                          projects: current.projects.filter(
                            (_, projectIndex) => projectIndex !== index,
                          ),
                        }))
                      }
                      className="text-sm font-semibold text-red-700 underline underline-offset-4"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    <Field
                      id={`project-title-${index}`}
                      label="Project title"
                      value={project.title}
                      onChange={(value) =>
                        updateProject(index, "title", value)
                      }
                      required
                    />
                    <div>
                      <label
                        htmlFor={`project-category-${index}`}
                        className="text-sm font-semibold text-neutral-800"
                      >
                        Category <span className="text-accent">*</span>
                      </label>
                      <select
                        id={`project-category-${index}`}
                        value={project.category}
                        onChange={(event) =>
                          updateProject(
                            index,
                            "category",
                            event.target.value as CmsProject["category"],
                          )
                        }
                        className="mt-2 min-h-12 w-full border border-neutral-300 bg-white px-4 text-sm text-neutral-950"
                      >
                        {projectCategories.map((category) => (
                          <option key={category}>{category}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <TextAreaField
                    id={`project-description-${index}`}
                    label="Description"
                    value={project.description}
                    onChange={(value) =>
                      updateProject(index, "description", value)
                    }
                    rows={4}
                  />
                  <div className="grid gap-5 md:grid-cols-2">
                    <Field
                      id={`project-image-${index}`}
                      label="Image URL"
                      type="url"
                      value={project.imageUrl}
                      onChange={(value) =>
                        updateProject(index, "imageUrl", value)
                      }
                      hint="Leave blank to show the existing placeholder."
                    />
                    <Field
                      id={`project-alt-${index}`}
                      label="Image description"
                      value={project.imageAlt}
                      onChange={(value) =>
                        updateProject(index, "imageAlt", value)
                      }
                      hint="Describe the image for screen-reader users."
                    />
                  </div>
                </article>
              ))}
              <button
                type="button"
                onClick={() =>
                  setContent((current) => ({
                    ...current,
                    projects: [
                      ...current.projects,
                      {
                        id: `project-${Date.now().toString(36)}`,
                        title: "New project",
                        category: "Acrylic Displays",
                        description: "",
                        imageUrl: "",
                        imageAlt: "",
                      },
                    ],
                  }))
                }
                className="min-h-11 border border-neutral-950 bg-white px-5 text-sm font-semibold text-neutral-950 hover:bg-neutral-950 hover:text-white"
              >
                Add project
              </button>
            </section>
          ) : null}

          <div className="sticky bottom-4 mt-10 flex flex-col gap-4 border border-line bg-white/95 p-4 shadow-lg backdrop-blur sm:flex-row sm:items-center sm:justify-between">
            <div aria-live="polite">
              {status ? (
                <p
                  className={`text-sm font-medium ${
                    status.type === "success"
                      ? "text-emerald-700"
                      : "text-red-700"
                  }`}
                >
                  {status.message}
                </p>
              ) : (
                <p className="text-sm text-neutral-500">
                  Review your changes before saving.
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={saveContent}
              disabled={isSaving}
              className="min-h-12 shrink-0 bg-accent px-6 font-semibold text-white transition-colors hover:bg-accent-strong disabled:cursor-wait disabled:opacity-60"
            >
              {isSaving ? "Saving…" : "Save changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
