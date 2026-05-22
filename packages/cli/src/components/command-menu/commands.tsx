import type { Command } from "./types";

export const COMMANDS: Command[] = [
    {
        name: "new",
        description: "Start a new conversation",
        value: "/new",
    },
    {
        name: "agents",
        description: "Switch agents",
        value: "/agents"
    },
    {
        name: "models",
        description: "Browse AI models",
        value: "/models"
    },
    {
        name: "sessions",
        description: "Browse past sessions",
        value: "/sessions"
    },
    {
        name: "theme",
        description: "Change coılor theme",
        value: "/theme",
    },
    {
        name: "login",
        description: "Login using browser",
        value: "/login"
    },
    {
        name: "logout",
        description: "Logout",
        value: "/logout",
    },
    {
        name: "upgrade",
        description: "Buy more credits",
        value: "/uprage",
    },
    {
        name: "usage",
        description: "Show usage",
        value: "/usage",
    },
    {
        name: "exit",
        description: "Exit the program",
        value: "/exit",
        action: (ctx) => {
            ctx.exit();
        }
    }
];