import {defineType, defineField} from 'sanity';

export default defineType({
  name: 'landingPage',
  title: 'Landing Page',
  type: 'document',

  fields: [
    defineField({
      name: 'heroHeading',
      title: 'Hero Heading',
      type: 'string',
    }),

    defineField({
      name: 'heroSubHeading',
      title: 'Hero Sub Heading',
      type: 'string',
    }),

    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: {hotspot: true},
    }),

    /* ---------------- PRODUCTS ---------------- */
    defineField({
      name: 'products',
      title: 'Products',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'title', type: 'string'},
            {name: 'price', type: 'number'},
            {name: 'description', type: 'text'},
            {
              name: 'variants',
              type: 'array',
              of: [{type: 'string'}],
            },
            {
              name: 'images',
              type: 'array',
              of: [{type: 'image', options: {hotspot: true}}],
            },
          ],
        },
      ],
    }),
  ],
});
