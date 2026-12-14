import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { AppId } from "@/types";

// Cada aplicativo é baixado só quando sua janela é aberta.
export const applications: Record<AppId, ComponentType> = {
  "about-me": dynamic(() => import("./about-me").then((module) => module.AboutMe)),
  resume: dynamic(() => import("./resume").then((module) => module.Resume)),
  projects: dynamic(() => import("./projects/project-explorer").then((module) => module.ProjectExplorer)),
  skills: dynamic(() => import("./skills").then((module) => module.Skills)),
  contact: dynamic(() => import("./contact").then((module) => module.Contact)),
  terminal: dynamic(() => import("./terminal").then((module) => module.Terminal)),
  "recycle-bin": dynamic(() => import("./recycle-bin").then((module) => module.RecycleBin)),
  settings: dynamic(() => import("./settings").then((module) => module.Settings)),
  "about-site": dynamic(() => import("./about-site").then((module) => module.AboutSite)),
};
