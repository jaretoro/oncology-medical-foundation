import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'teamMember',
  title: 'Person',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role',
      description: 'Optional, e.g. "Executive Director". Shown under the name.',
      type: 'string',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      description:
        'A clear photo, ideally square or portrait. Click the crop icon to choose which part stays visible.',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'bio',
      title: 'Bio',
      description: 'Always shown on the card.',
      type: 'bioText',
    }),
    defineField({
      name: 'moreBio',
      title: 'More (optional)',
      description:
        'For long bios. This part stays hidden until the visitor clicks "Continue reading". Leave empty for short bios.',
      type: 'bioText',
    }),
  ],
  orderings: [{title: 'Name', name: 'nameAsc', by: [{field: 'name', direction: 'asc'}]}],
  preview: {
    select: {title: 'name', subtitle: 'role', media: 'photo'},
  },
})
