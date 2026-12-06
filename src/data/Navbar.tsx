import type {NavItem} from "../types/Navbar.tsx";

export const navItems: NavItem[] = [
    { label: "Home", to: "/" },
    {
        label: "À propos",
        to: "/a-propos/qui-sommes-nous",
        sousLiens: [
            { label: "Qui sommes nous", to: "/a-propos/qui-sommes-nous" },
            { label: "Savoir faire", to: "/a-propos/savoir-faire" },
            { label: "Certifications", to: "/a-propos/certifications" },
            { label: "Implentatations", to: "/a-propos/implentatations" },
        ],
    },
    {
        label: "Services",
        to: "/services",
        sousLiens: [
            { label: "Déménagement particulier", to: "/services/demenagement-particulier" },
            { label: "Service 3 arrive bientôt", to: "/services/transert-entreprise" },
            { label: "Service 3 arrive bientôt", to: "/services/service-3" },
            { label: "Service 4 arrive bientôt", to: "/services/service-4" },

        ],
    },
    { label: "Actualités", to: "/actualites" },
    { label: "Contact", to: "/contact" },
];

export const telephone = "+33 1 84 16 70 26";