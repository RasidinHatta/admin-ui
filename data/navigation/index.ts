import { IconDashboard, IconFile, IconHelp, IconMessage, IconSettings, IconUsers } from "@tabler/icons-react";

export const navData = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpeg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/admin",
      icon: IconDashboard,
    },
    {
      title: "Document",
      url: "/admin/documents",
      icon: IconFile,
    },
    {
      title: "Comment",
      url: "/admin/comments",
      icon: IconMessage,
    },
    {
      title: "User",
      url: "/admin/users",
      icon: IconUsers,
    }
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "/admin/settings",
      icon: IconSettings,
    },
    {
      title: "Get Help",
      url: "/admin/help",
      icon: IconHelp,
    },
  ]
}

export const routeTitles: Record<string, string> = {
  "/admin": "Dashboard Overview",
  "/admin/documents": "Document Management",
  "/admin/comments": "Comment Management",
  "/admin/users": "User Management",
  "/admin/settings": "Configuration",
  "/admin/help": "Help & Support",
};