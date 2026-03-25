import { defineField, defineType } from "sanity";

export const flight = defineType({
  name: "flight",
  title: "Flight",
  type: "document",
  fields: [
    defineField({
      name: "airlineName",
      title: "Airline Name",
      type: "string",
      initialValue: "Sky-Pass",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "flightNumber",
      title: "Flight Number",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "priceInCents",
      title: "Price (in cents)",
      type: "number",
      description: "Price in cents for Stripe integrity",
      validation: (rule) => rule.required().min(0).integer(),
    }),
    defineField({
      name: "origin",
      title: "Origin",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "destination",
      title: "Destination",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "departureTime",
      title: "Departure Time",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "arrivalTime",
      title: "Arrival Time",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featuredImage",
      title: "Featured Image",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
  ],
  preview: {
    select: {
      title: "flightNumber",
      subtitle: "airlineName",
      media: "featuredImage",
    },
    prepare({ title, subtitle }) {
      return {
        title: `Flight ${title}`,
        subtitle: subtitle ?? "Sky-Pass",
      };
    },
  },
});
