import { Globe, Github, Linkedin } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ProfileAboutProps {
  bio: string;
  linkedInUrl?: string;
  gitHubUrl?: string;
  websiteUrl?: string;
}

export function ProfileAbout({ bio, linkedInUrl, gitHubUrl, websiteUrl }: ProfileAboutProps) {
  const hasSocialLinks = linkedInUrl || gitHubUrl || websiteUrl;

  return (
    <Card className="p-6">
      <h3 className="text-base font-bold text-bridge-dark font-display mb-3">
        Hakkında
      </h3>
      <p className="text-sm text-bridge-dark leading-relaxed whitespace-pre-wrap">
        {bio}
      </p>

      {hasSocialLinks && (
        <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-gray-100">
          {linkedInUrl && (
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-bridge-orange hover:underline transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          )}
          {gitHubUrl && (
            <a
              href={gitHubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-bridge-orange hover:underline transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          )}
          {websiteUrl && (
            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-bridge-orange hover:underline transition-colors"
            >
              <Globe className="w-4 h-4" />
              Website
            </a>
          )}
        </div>
      )}
    </Card>
  );
}
