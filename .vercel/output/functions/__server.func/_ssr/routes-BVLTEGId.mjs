import { i as __toESM } from "../_runtime.mjs";
import { L as require_react, v as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BVLTEGId.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NAV = [
	{
		href: "#alignment",
		label: "Strategic Relevance"
	},
	{
		href: "#proof",
		label: "Proof"
	},
	{
		href: "#work",
		label: "Selected Work"
	},
	{
		href: "#documents",
		label: "Documents"
	},
	{
		href: "#contact",
		label: "Contact"
	}
];
var PERSON_JSON_LD = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: "Yousef G. Baarah",
	jobTitle: "Strategic Communications, Brand & Reputation Executive",
	email: "mailto:yousefgbaarah@gmail.com",
	telephone: "+962779333384",
	address: {
		"@type": "PostalAddress",
		addressLocality: "Amman",
		addressCountry: "JO"
	},
	sameAs: ["https://www.linkedin.com/in/yousefgbaarah/", "https://www.behance.net/YGB"],
	knowsLanguage: [
		"Arabic",
		"English",
		"French"
	]
};
function Home() {
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (event.key === "Escape") setMenuOpen(false);
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, []);
	(0, import_react.useEffect)(() => {
		const onResize = () => {
			if (window.innerWidth > 980) setMenuOpen(false);
		};
		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			dangerouslySetInnerHTML: { __html: JSON.stringify(PERSON_JSON_LD) }
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			className: "skip-link",
			href: "#main-content",
			children: "Skip to content"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "topbar",
			"aria-label": "Primary navigation",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container topbar-inner",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "brandmark",
						href: "#top",
						"aria-label": "Yousef G. Baarah executive profile home",
						children: ["YGB", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "•"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "topnav",
						"aria-label": "Primary",
						children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: item.href,
							children: item.label
						}, item.href))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "mobile-menu",
						type: "button",
						"aria-expanded": menuOpen,
						"aria-controls": "mobile-nav",
						"aria-label": menuOpen ? "Close navigation" : "Open navigation",
						onClick: () => setMenuOpen((open) => !open),
						children: "Menu"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `mobile-nav${menuOpen ? " open" : ""}`,
						id: "mobile-nav",
						children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: item.href,
							onClick: () => setMenuOpen(false),
							children: item.label
						}, item.href))
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			tabIndex: -1,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "hero",
					id: "top",
					"aria-labelledby": "hero-title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container hero-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "eyebrow",
								children: "Executive Profile · Regional Perspective"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								id: "hero-title",
								children: [
									"Yousef",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"G. Baarah"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hero-title",
								children: "Strategic Communications, Brand & Reputation Executive"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "hero-copy",
								children: "I turn business priorities into visibility, credibility, influence, and measurable outcomes — bridging strategy, public narrative, media, brand and stakeholder value."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "hero-context",
								children: "A regional executive perspective for organisations navigating complex stakeholders, reputation, growth and transformation."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hero-rule",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "15+ years" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Jordan · MENA · GCC" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Arabic · English" })
								]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "hero-card",
							"aria-label": "Yousef G. Baarah portrait",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "portrait-stage",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "portrait-mark",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "monogram",
										"aria-hidden": "true",
										children: "YGB"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "portrait-caption",
										children: "Executive Profile"
									})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hero-card-copy",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Media-native. Business-driven. Built across institutional, corporate, media and premium-brand environments." })
							})]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "section",
					id: "alignment",
					"aria-labelledby": "alignment-title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "kicker",
								children: "01 / Strategic Relevance"
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "alignment-title",
								children: "Where communications becomes a strategic asset."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "lead",
								children: "The strongest contribution I make is helping organisations translate business priorities into a coherent narrative, stronger stakeholder alignment and measurable organisational value."
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "cap-grid",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "cap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Corporate Narrative" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Aligning organisational priorities, leadership voice and external communication into one coherent story." })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "cap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Institutional Positioning" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Strengthening credibility, reputation, executive visibility and stakeholder confidence in complex environments." })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "cap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Regional Stakeholder Strategy" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Connecting communications with media, government, partners, customers and broader business ecosystems." })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "cap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Brand & Digital Transformation" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Bringing brand, content, digital channels and execution closer to the organisation's strategic priorities." })]
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "section navy",
					id: "proof",
					"aria-labelledby": "proof-title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "kicker",
								children: "02 / Selected Proof"
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "proof-title",
								children: "Evidence before adjectives."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "lead",
								children: "A selection of outcomes from work across media, institutional communications, premium brands and strategic partnerships."
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "metrics",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "metric",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "US$1.2M" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Partnership / programme value mobilised through",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "The Journal: Jordan's Annual Investment Guide" }),
										"."
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "metric",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "50.3%" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "National TV viewership share during Roya Ramadan 2024." })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "metric",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "48.3M" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reach generated for Soul Arabia." })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "metric",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "US$300K+" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Commercial outcomes generated through Soul Arabia over 32 months." })]
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "section",
					id: "work",
					"aria-labelledby": "work-title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "kicker",
								children: "03 / Selected Work"
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "work-title",
								children: "Four moments that explain how I work."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "lead",
								children: "The common thread is not a particular channel or title. It is the ability to connect strategic intent, communications and execution to an outcome."
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "work-grid",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "case",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "case-meta",
											children: "Institutional Influence"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "The Journal" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Designed and developed a high-value investment-focused publishing platform and partnership ecosystem connecting editorial authority with institutional stakeholders." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "case-result",
											children: "Result: US$1.2M partnership / programme value mobilised."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "case",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "case-meta",
											children: "National-Scale Communications"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Roya Media Group" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Worked across communications, marketing, media relations and campaign coordination in a high-volume national media environment." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "case-result",
											children: "Result: 50.3% national viewership share; 65% advertising-spend reduction; 35% reach increase."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "case",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "case-meta",
											children: "Premium Brand & Commercial Growth"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Soul Arabia" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Built a premium lifestyle media platform's audience and commercial ecosystem while leading strategic communications, brand standards and partnership development." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "case-result",
											children: "Result: 48.3M reach; 62.1M impressions; 400K+ followers; US$300K+ commercial outcomes."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "case",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "case-meta",
											children: "Digital & Commercial Transformation"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Venture Magazine" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Combined premium-media positioning, editorial strategy, audience development and commercial partnerships across a broad luxury and hospitality ecosystem." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "case-result",
											children: "Result: 400% website traffic growth across a premium-brand account ecosystem."
										})
									]
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "section dark",
					"aria-labelledby": "regional-title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container region",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "kicker",
								children: "04 / Regional Perspective"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "quote",
								id: "regional-title",
								children: "Built across markets. Fluent in the region."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "region-visual",
								"aria-hidden": "true",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "route" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "region-label",
									children: "Jeddah · Amman · GCC"
								})]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "region-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Raised in Jeddah and professionally developed across Jordan and the wider MENA/GCC communications environment, I bring a practical understanding of the cultural, institutional and relationship dynamics that shape business across the region." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "My career has included media organisations, institutional environments, premium brands, strategic partnerships and reputation-sensitive corporate relationships — giving me a perspective that connects communication quality with business context." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "region-points",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "point",
											children: "GCC business-culture familiarity"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "point",
											children: "Arabic-native / English-fluent"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "point",
											children: "Cross-sector stakeholder fluency"
										})
									]
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "section",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container perspectives",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "kicker",
							children: "05 / Executive Perspective"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "think-head",
							children: "How I think."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "principles",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "principle",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "“I don't do visibility without value.”" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "principle",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "“I bridge strategy and execution.”" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "principle",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "“Media-native. Business-driven.”" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "principle",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Communications is a business function — not simply a support function." })
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "section",
					id: "documents",
					"aria-labelledby": "documents-title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "kicker",
								children: "06 / Documents"
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "documents-title",
								children: "Go deeper when useful."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "lead",
								children: "A concise executive snapshot first, followed by the complete professional record."
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "downloads",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "download",
								href: "/assets/Yousef_Baarah_Executive_Profile_OnePage.pdf",
								target: "_blank",
								rel: "noopener noreferrer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "One-Page Executive Profile" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Concise executive snapshot and selected impact." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "btn primary",
									children: "Open PDF"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "download",
								href: "/assets/Yousef_G_Baarah_Executive_Resume.pdf",
								target: "_blank",
								rel: "noopener noreferrer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Full Executive Resume" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Detailed professional history, proof, education and credentials." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "btn",
									children: "Open PDF"
								})]
							})]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "cta",
					id: "contact",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container cta-inner",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "kicker",
							children: "07 / Where Strategy Aligns"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Open to meaningful strategic alignment where communications, reputation, stakeholder influence and organisational growth intersect." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "cta-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "btn primary",
								href: "mailto:yousefgbaarah@gmail.com?subject=Strategic%20Alignment",
								children: "Email Yousef"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "btn secondary",
								href: "https://www.linkedin.com/in/yousefgbaarah/",
								target: "_blank",
								rel: "noopener noreferrer",
								children: "LinkedIn"
							})]
						})]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container footer-inner",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "© 2026 Yousef G. Baarah" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Strategic Communications · Brand · Reputation" })]
		}) })
	] });
}
//#endregion
export { Home as component };
