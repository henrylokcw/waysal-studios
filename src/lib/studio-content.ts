import world from "@/assets/waysal-world.png.asset.json";
import treehouse from "@/assets/waysal-treehouse.png.asset.json";
import cavern from "@/assets/waysal-cavern.png.asset.json";

export const worldImage = world.url;
export const categories = [
  {
    slug: "videos",
    title: "YouTube videos",
    description: "Build tutorials, survival adventures and behind the scenes.",
    label: "Watch & discover",
  },
  {
    slug: "mods",
    title: "Mods",
    description: "New mechanics, new biomes and more ways to play.",
    label: "Expand your world",
  },
  {
    slug: "resource-packs",
    title: "Resource packs",
    description: "Thoughtful textures, custom models and a fresh perspective.",
    label: "Make it your own",
  },
  {
    slug: "plugins",
    title: "Plugins",
    description: "Tools and experiences for your Minecraft server.",
    label: "Build your community",
  },
] as const;

export const projects = [
  {
    slug: "a-world-worth-building",
    category: "videos",
    title: "A world worth building",
    description:
      "An adventure in stone, spruce and a little imagination. Explore our medieval kingdom, one block at a time.",
    image: world.url,
    tag: "World showcase",
    date: "2 December 2026",
    status: "Video concept",
    details:
      "A cinematic tour of a sprawling kingdom, from the riverside paths to the highest castle towers. This showcase is a preview of the kind of worlds we love to create.",
  },
  {
    slug: "the-treehouse-project",
    category: "videos",
    title: "The treehouse project",
    description:
      "A home above the treetops. A closer look at our forest village and the ideas behind it.",
    image: treehouse.url,
    tag: "Build series",
    date: "28 November 2026",
    status: "Video concept",
    details:
      "Woodland homes, suspended walkways and a waterfall at the heart of it all. Our treehouse project explores building with the landscape instead of against it.",
  },
  {
    slug: "beneath-the-surface",
    category: "mods",
    title: "Beneath the surface",
    description:
      "Discover a different side of the underground, with crystal caves and living landscapes.",
    image: cavern.url,
    tag: "Exploration mod",
    date: "24 November 2026",
    status: "In development",
    details:
      "An exploration-focused concept with luminous caverns, new underground landscapes and discoveries tucked into every corner. Release files and compatibility details will be added when the project is ready.",
  },
  {
    slug: "a-familiar-world",
    category: "resource-packs",
    title: "A familiar world, reimagined",
    description: "A fresh take on the textures you know. Made to feel unmistakably Minecraft.",
    image: treehouse.url,
    tag: "Resource pack",
    date: "20 November 2026",
    status: "In development",
    details:
      "A vanilla-inspired resource pack concept that brings a little more detail and character to natural materials. Release files and supported versions will be listed here when available.",
  },
  {
    slug: "better-together",
    category: "plugins",
    title: "Better together",
    description: "Small server improvements that make a big difference to your community.",
    image: world.url,
    tag: "Server plugin",
    date: "16 November 2026",
    status: "In development",
    details:
      "A collection of server-quality-of-life ideas focused on shared worlds and welcoming communities. This project is in development; installation instructions will accompany its first release.",
  },
];
