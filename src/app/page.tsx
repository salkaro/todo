import { TodoList } from '@/components/TodoList';

export const metadata = {
    title: {
        default: "Todo App - Organize Your Tasks",
        template: "%s | Todo App",
    },
    description: "A clean, modern todo application to help you organize and manage your daily tasks efficiently",
    keywords: ["todo", "tasks", "productivity", "task management", "organizer", "to-do list"],
    authors: [{ name: "Your Name" }],
    creator: "Your Name",
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "/",
        title: "Todo App - Organize Your Tasks",
        description: "A clean, modern todo application to help you organize and manage your daily tasks efficiently",
        siteName: "Todo App",
    },
    twitter: {
        card: "summary_large_image",
        title: "Todo App - Organize Your Tasks",
        description: "A clean, modern todo application to help you organize and manage your daily tasks efficiently",
        creator: "@yourusername",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    icons: {
        icon: "/favicon.ico",
        shortcut: "/favicon-16x16.png",
        apple: "/apple-touch-icon.png",
    },
    manifest: "/site.webmanifest",
};

export const viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    ],
};

export default function HomePage() {
    return <TodoList />;
}
