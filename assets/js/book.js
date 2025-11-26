
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#4A7C75", // soft teal
                        "background-light": "#F5EFE6", // soft cream
                        "background-dark": "#2a2320", // dark version of brown
                        "ui-primary": "#4E403B", // deep muted brown
                        "ui-dark": "#d3c8c4",
                        "accent": "#E57A44", // warm orange
                        "condition-new": "#FFD700", // Bright Gold/Yellow
                        "condition-like-new": "#2E8B57", // Clean Green
                        "condition-good": "#4682B4", // Muted Blue
                        "condition-worn": "#A0522D" // Earthy Brown
                    },
                    fontFamily: {
                        "display": ["Plus Jakarta Sans", "sans-serif"],
                        "pixel": ["'Press Start 2P'", "cursive"]
                    },
                    borderRadius: {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    boxShadow: {
                        'pixel': '4px 4px 0px 0px rgba(0,0,0,0.75)',
                        'pixel-sm': '2px 2px 0px 0px rgba(0,0,0,0.75)',
                        'pixel-inset': 'inset 2px 2px 0px 0px rgba(0,0,0,0.25), inset -2px -2px 0px 0px rgba(255,255,255,0.25)',
                    }
                },
            },
        }
    