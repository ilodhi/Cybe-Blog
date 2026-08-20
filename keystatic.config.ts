import { collection, config, fields, singleton } from "@keystatic/core";
import { buildSettingsSingletons } from "./keystatic/settings-schemas";

const env =
	typeof process !== "undefined" && process.env
		? process.env
		: (import.meta as { env?: Record<string, string | undefined> }).env || {};

const storage =
	env.KEYSTATIC_GITHUB_REPO &&
	env.KEYSTATIC_GITHUB_CLIENT_ID &&
	env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
	env.KEYSTATIC_SECRET
		? {
				kind: "github" as const,
				repo: env.KEYSTATIC_GITHUB_REPO as `${string}/${string}`,
			}
		: { kind: "local" as const };

const postSchema = {
	title: fields.slug({
		name: {
			label: "Title",
			description: "Post title and URL slug",
		},
	}),
	published: fields.date({
		label: "Published date",
		defaultValue: { kind: "today" },
	}),
	updated: fields.date({
		label: "Updated date",
		description: "Optional. Leave empty if the post has not been revised.",
	}),
	description: fields.text({
		label: "Description",
		description: "Short summary shown in post lists and SEO meta tags.",
		multiline: true,
	}),
	category: fields.text({
		label: "Category",
		description: "e.g. Write-ups, Notes, Resources, General",
	}),
	tags: fields.array(fields.text({ label: "Tag" }), {
		label: "Tags",
		itemLabel: (props) => props.value || "Tag",
	}),
	image: fields.text({
		label: "Cover image",
		description:
			'Optional. Relative path (e.g. ./images/cover.jpg) or "api" for a random cover.',
	}),
	pinned: fields.checkbox({
		label: "Pin to top",
		defaultValue: false,
	}),
	draft: fields.checkbox({
		label: "Draft",
		description: "Draft posts are hidden from the live site.",
		defaultValue: false,
	}),
	comment: fields.checkbox({
		label: "Allow comments",
		defaultValue: true,
	}),
	lang: fields.text({
		label: "Language override",
		description: "Only set if this post is not in the site default language.",
	}),
	author: fields.text({ label: "Author" }),
	sourceLink: fields.url({ label: "Source link" }),
	licenseName: fields.text({ label: "License name" }),
	licenseUrl: fields.url({ label: "License URL" }),
	password: fields.text({
		label: "Password",
		description: "Optional. Encrypts the post content when set.",
	}),
	passwordHint: fields.text({
		label: "Password hint",
		description: "Shown when a reader enters the wrong password.",
	}),
	content: fields.mdx({
		label: "Content",
		extension: "md",
		options: {
			image: {
				directory: "public/assets/images/posts",
				publicPath: "/assets/images/posts/",
			},
		},
	}),
};

export default config({
	storage,
	collections: {
		posts: collection({
			label: "Posts",
			slugField: "title",
			path: "src/content/posts/*",
			format: { contentField: "content" },
			columns: ["title", "published", "category", "draft"],
			entryLayout: "content",
			schema: postSchema,
		}),
	},
	singletons: {
		...buildSettingsSingletons(),
		about: singleton({
			label: "About Page",
			path: "src/content/spec/about",
			format: { contentField: "content" },
			schema: {
				content: fields.mdx({
					label: "Content",
					extension: "md",
				}),
			},
		}),
		guestbook: singleton({
			label: "Guestbook Page",
			path: "src/content/spec/guestbook",
			format: { contentField: "content" },
			schema: {
				title: fields.text({ label: "Page title" }),
				description: fields.text({
					label: "Page description",
					multiline: true,
				}),
				content: fields.mdx({
					label: "Content",
					extension: "md",
				}),
			},
		}),
		taxonomy: singleton({
			label: "Tags & Categories",
			description:
				"Preset lists to keep your blog organized. Copy names into posts as needed.",
			path: "src/content/taxonomy",
			schema: {
				categories: fields.array(fields.text({ label: "Category" }), {
					label: "Categories",
					itemLabel: (props) => props.value || "Category",
				}),
				tags: fields.array(fields.text({ label: "Tag" }), {
					label: "Suggested tags",
					itemLabel: (props) => props.value || "Tag",
				}),
			},
		}),
	},
});
