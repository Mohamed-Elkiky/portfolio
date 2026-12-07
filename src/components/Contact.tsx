import CopyEmailButton from "@/components/CopyEmailButton";
import { site } from "@/data/site";

const buttonBase =
  "inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const details = [
  { label: "Email", href: `mailto:${site.email}`, text: site.email, external: false },
  { label: "GitHub", href: site.github, text: site.githubHandle, external: true },
  { label: "LinkedIn", href: site.linkedin, text: site.linkedinHandle, external: true },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="pt-24">
      <h2 id="contact-heading" className="font-display text-3xl font-bold">
        Contact
      </h2>

      <div className="mt-10 rounded-2xl border border-line bg-surface p-6 sm:p-12">
        <p className="max-w-xl text-lg text-muted">
          I&apos;m open to graduate software engineering roles in the UK. If you&apos;re hiring or
          want to talk about a project, get in touch.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={`mailto:${site.email}`}
            className={`${buttonBase} bg-accent text-white hover:bg-ink`}
          >
            Email me
          </a>
          <CopyEmailButton email={site.email} />
          <a
            href={site.cv}
            download
            className={`${buttonBase} border border-line text-ink hover:border-accent hover:text-accent`}
          >
            Download CV <span className="sr-only">(PDF)</span>
          </a>
        </div>

        <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
          {details.map((item) => (
            <div key={item.label}>
              <dt className="text-sm font-semibold text-ink">{item.label}</dt>
              <dd className="mt-1">
                <a
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="text-sm break-all text-muted transition-colors hover:text-accent focus-visible:text-accent"
                >
                  {item.text}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
