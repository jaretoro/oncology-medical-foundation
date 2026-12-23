import {defineArrayMember, defineType} from 'sanity'

// Deliberately small rich-text setup for bios: paragraphs, a subheading
// (used for things like "Education" above a list), bullet lists, bold and
// italic. Fewer options keeps the editor simple and the site consistent.
export default defineType({
  name: 'bioText',
  title: 'Bio text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Paragraph', value: 'normal'},
        {title: 'Subheading', value: 'h4'},
      ],
      lists: [{title: 'Bullet list', value: 'bullet'}],
      marks: {
        decorators: [
          {title: 'Bold', value: 'strong'},
          {title: 'Italic', value: 'em'},
        ],
        annotations: [],
      },
    }),
  ],
})
