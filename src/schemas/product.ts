import { defineField, defineType } from "sanity";

export default defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name.en", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "name",
      title: "Name",
      type: "object",
      fields: [
        defineField({ name: "en", title: "English", type: "string", validation: (Rule) => Rule.required() }),
        defineField({ name: "es", title: "Spanish", type: "string", validation: (Rule) => Rule.required() }),
      ],
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "object",
      fields: [
        defineField({ name: "en", title: "English", type: "text" }),
        defineField({ name: "es", title: "Spanish", type: "text" }),
      ],
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Sunglasses", value: "sunglasses" },
          { title: "Optical Frames", value: "optical" },
          { title: "Reading Glasses", value: "reading" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "material",
      title: "Material",
      type: "string",
      options: {
        list: [
          { title: "Metal", value: "Metal" },
          { title: "Acetate", value: "Acetate" },
          { title: "TR90", value: "TR90" },
          { title: "Titanium", value: "Titanium" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "colors",
      title: "Available Colors",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Black", value: "Black" },
          { title: "Gold", value: "Gold" },
          { title: "Silver", value: "Silver" },
          { title: "Tortoise", value: "Tortoise" },
          { title: "Navy", value: "Navy" },
          { title: "Red", value: "Red" },
          { title: "Rose Gold", value: "Rose Gold" },
          { title: "Brown", value: "Brown" },
        ],
      },
    }),
    defineField({
      name: "style",
      title: "Style",
      type: "string",
      options: {
        list: [
          { title: "Aviator", value: "Aviator" },
          { title: "Wayfarer", value: "Wayfarer" },
          { title: "Sport", value: "Sport" },
          { title: "Round", value: "Round" },
          { title: "Cat Eye", value: "Cat Eye" },
          { title: "Square", value: "Square" },
          { title: "Rectangle", value: "Rectangle" },
          { title: "Geometric", value: "Geometric" },
        ],
      },
    }),
    defineField({
      name: "image",
      title: "Product Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "featured",
      title: "Featured Product",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: "name.en",
      subtitle: "category",
      media: "image",
    },
  },
});
