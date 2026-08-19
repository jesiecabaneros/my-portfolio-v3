import { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "./Reveal";
import { NodeField } from "./NodeField";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const EMAIL = "jccabaneros18@gmail.com";

const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Project enquiry",
)}&body=${encodeURIComponent(
  "Hi Jesie,\n\nA bit about the project:\n\n- What you're building:\n- Timeline:\n- Budget range:\n\nThanks!",
)}`;

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (insecure context / permissions) — the mailto link
      // and the visible address both still work, so fail quietly.
    }
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
    {
      icon: Phone,
      label: "Phone",
      value: "+63 906 926 7599",
      href: "tel:+639069267599",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Zamboanga del Norte, Philippines",
      href: "https://www.google.com/maps/search/Zamboanga+del+Norte,+Philippines",
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/jesiecabaneros",
      username: "@jesiecabaneros",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jesie-cabaneros-53a03916b/",
      username: "Jesie Cabaneros",
    },
  ];

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden py-20 px-4 sm:px-6 lg:px-8 bg-muted/30"
    >
      <NodeField variant="emerald" seed={41} count={28} className="opacity-30 drift" />

      <div className="relative max-w-7xl mx-auto">
        <Reveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl mb-4">Let's Work Together</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I'm always interested in discussing new opportunities and
            challenging projects
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12">
          <Reveal className="space-y-8">
            <div>
              <h3 className="text-2xl mb-6">Get in Touch</h3>
              <p className="text-lg text-muted-foreground mb-8">
                Whether you need an AI system built, automation wired across the
                tools you already use, or a developer to join your team — I'd
                love to hear about it.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{info.label}</p>
                    <a
                      href={info.href}
                      target={info.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        info.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="text-foreground hover:text-primary transition-colors"
                    >
                      {info.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-lg mb-4">Connect with me</h4>
              <div className="space-y-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 p-3 rounded-lg border border-border hover:bg-accent transition-colors"
                  >
                    <social.icon className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">{social.label}</p>
                      <p className="text-sm text-muted-foreground">
                        {social.username}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <Card className="relative overflow-hidden border-indigo-400/25">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-fuchsia-500/10"
              />
              <CardHeader className="relative">
                <CardTitle className="text-2xl">Start a conversation</CardTitle>
              </CardHeader>

              <CardContent className="relative space-y-6">
                <p className="text-muted-foreground">
                  Email is the fastest way to reach me — I reply within one
                  business day. Tell me what you're building and roughly when you
                  need it.
                </p>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button asChild className="flex-1">
                    <a href={MAILTO}>
                      <Mail className="mr-2 h-4 w-4" />
                      Email me
                    </a>
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={copyEmail}
                    aria-live="polite"
                    className="flex-1"
                  >
                    {copied ? (
                      <>
                        <Check className="mr-2 h-4 w-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy address
                      </>
                    )}
                  </Button>
                </div>

                <div className="rounded-lg border border-border bg-background/50 p-4">
                  <p className="font-mono text-sm break-all">{EMAIL}</p>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                  {[
                    "AI systems & agents",
                    "Workflow automation",
                    "Frontend engineering",
                    "Consulting",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-muted/50 px-3 py-1 text-xs text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
