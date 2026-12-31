import type { Config } from "tailwindcss";

const escala = Object.fromEntries(
  [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((n) => [n, `rgb(var(--escala-${n}) / <alpha-value>)`]),
);

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    screens: {
      'xs': '375px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '36': '9rem',
        '44': '11rem',
      },
      fontFamily: {
        'display': ['var(--letra-titulo)'],
        'serif': ['var(--letra-titulo)'],
        'sans': ['var(--letra-texto)'],
        'roman': ['Cinzel', 'Georgia', 'serif'],
      },
      colors: {
        // Laranja do desenho antigo remapeado para o dourado da marca (calculadoras e selos).
        orange: escala,
        amber: escala,
        // Cores da marca: o valor muda com o tema (index.css). Dourado nas páginas de anúncio, petróleo nas outras.
        "marca": "rgb(var(--marca) / <alpha-value>)",
        "marca-escura": "rgb(var(--marca-escura) / <alpha-value>)",
        "marca-clara": "rgb(var(--marca-clara) / <alpha-value>)",
        "marca-media": "rgb(var(--marca-media) / <alpha-value>)",
        "tinta": "rgb(var(--tinta) / <alpha-value>)",
        "claro": "rgb(var(--claro) / <alpha-value>)",
        "claro-2": "rgb(var(--claro-2) / <alpha-value>)",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        whatsapp: {
          header: "hsl(var(--whatsapp-header))",
          "header-dark": "hsl(var(--whatsapp-header-dark))",
          bg: "hsl(var(--whatsapp-bg))",
          "bubble-received": "hsl(var(--whatsapp-bubble-received))",
          "bubble-sent": "hsl(var(--whatsapp-bubble-sent))",
          "send-btn": "hsl(var(--whatsapp-send-btn))",
          check: "hsl(var(--whatsapp-check))",
          time: "hsl(var(--whatsapp-time))",
          "input-bg": "hsl(var(--whatsapp-input-bg))",
          divider: "hsl(var(--whatsapp-divider))",
        },
        // Paleta exclusiva da área /prev (Advogado Previdenciário) — editorial monocromático
        "prev-paper": "#FAF8F3",
        "prev-ink": "#0A0908",
        "prev-ink-soft": "#2A2825",
        "prev-rule": "#E8E3D8",
        "prev-bone": "#EFEAE0",
        "prev-accent": "#7F6540",
        "prev-accent-soft": "rgba(139,111,71,0.12)",
        "prev-deep": "#14110D",
        // Aliases legados (mapeados pra nova paleta) — não quebrar componentes existentes
        "prev-navy": "#14110D",
        "prev-gold": "#7F6540",
        "prev-beige": "#FAF8F3",
        "prev-salvia": "#E8E3D8",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "fade-in": {
          from: {
            opacity: "0",
            transform: "translateY(10px)",
          },
          to: {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "slide-in": {
          from: {
            transform: "translateX(-100%)",
            opacity: "0",
          },
          to: {
            transform: "translateX(0)",
            opacity: "1",
          },
        },
        "fade-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(20px)"
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)"
          }
        },
        "scale-up": {
          "0%": {
            opacity: "0",
            transform: "scale(0.95)"
          },
          "100%": {
            opacity: "1",
            transform: "scale(1)"
          }
        },
        "pulse-dot": {
          "0%, 100%": {
            opacity: "1",
            transform: "scale(1)"
          },
          "50%": {
            opacity: "0.6",
            transform: "scale(1.1)"
          }
        },
        "message-slide": {
          "0%": {
            opacity: "0",
            transform: "translateY(10px) scale(0.95)"
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0) scale(1)"
          }
        },
        "marquee": {
          "0%": {
            transform: "translateX(0)"
          },
          "100%": {
            transform: "translateX(-50%)"
          }
        },
        "new-message": {
          "0%": {
            opacity: "0",
            transform: "translateY(16px) scale(0.95)"
          },
          "60%": {
            opacity: "1",
            transform: "translateY(-2px) scale(1.01)"
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0) scale(1)"
          }
        },
        "typing-dot": {
          "0%, 60%, 100%": {
            transform: "translateY(0)",
            opacity: "0.4"
          },
          "30%": {
            transform: "translateY(-8px)",
            opacity: "1"
          }
        },
        "typing-wave": {
          "0%, 100%": {
            transform: "scaleY(0.4)",
            opacity: "0.4"
          },
          "50%": {
            transform: "scaleY(1)",
            opacity: "1"
          }
        },
        "chat-entrance": {
          "0%": {
            opacity: "0",
            transform: "translateY(40px) scale(0.95)"
          },
          "60%": {
            opacity: "1",
            transform: "translateY(-8px) scale(1.01)"
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0) scale(1)"
          }
        },
        "header-slide": {
          "0%": {
            opacity: "0",
            transform: "translateY(-20px)"
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)"
          }
        },
        "content-reveal": {
          "0%": {
            opacity: "0",
            transform: "translateY(15px) scale(0.98)"
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0) scale(1)"
          }
        },
        "button-pulse": {
          "0%, 100%": {
            transform: "scale(1)",
            boxShadow: "0 0 0 0 hsl(var(--whatsapp-send-btn) / 0.5)"
          },
          "50%": {
            transform: "scale(1.02)",
            boxShadow: "0 0 0 8px hsl(var(--whatsapp-send-btn) / 0)"
          }
        },
        "bubble-pop": {
          "0%": {
            opacity: "0",
            transform: "scale(0.8) translateY(10px)"
          },
          "50%": {
            transform: "scale(1.02) translateY(-2px)"
          },
          "100%": {
            opacity: "1",
            transform: "scale(1) translateY(0)"
          }
        },
        "mic-to-send": {
          "0%": {
            transform: "scale(1) rotate(0deg)"
          },
          "50%": {
            transform: "scale(0.8) rotate(90deg)"
          },
          "100%": {
            transform: "scale(1) rotate(0deg)"
          }
        },
        "header-status": {
          "0%, 100%": {
            opacity: "1"
          },
          "50%": {
            opacity: "0.7"
          }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "slide-in": "slide-in 0.3s ease-out",
        "fade-up": "fade-up 0.6s ease-out",
        "scale-up": "scale-up 0.3s ease-out",
        "pulse-dot": "pulse-dot 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "pulse-subtle": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "message-slide": "message-slide 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        "marquee": "marquee 30s linear infinite",
        "new-message": "new-message 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)",
        "typing-dot": "typing-dot 1.4s infinite ease-in-out",
        "typing-wave": "typing-wave 1.2s infinite ease-in-out",
        "chat-entrance": "chat-entrance 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        "header-slide": "header-slide 0.5s ease-out forwards",
        "content-reveal": "content-reveal 0.5s ease-out forwards",
        "button-pulse": "button-pulse 2s ease-in-out infinite",
        "bubble-pop": "bubble-pop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
        "mic-to-send": "mic-to-send 0.3s ease-out",
        "header-status": "header-status 2s ease-in-out infinite"
      },
      boxShadow: {
        "card": "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        "elegant": "var(--shadow-elegant)",
        "gold": "var(--shadow-gold)"
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
