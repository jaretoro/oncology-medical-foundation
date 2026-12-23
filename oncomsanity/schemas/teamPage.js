import {defineArrayMember, defineField, defineType} from 'sanity'

// One fixed document (id "teamPage") holding who appears in each section of
// the website's Team page, in order. Editors drag to reorder. A person can
// appear in both lists while being edited in one place.
const peopleList = (name, title, description) =>
  defineField({
    name,
    title,
    description,
    type: 'array',
    of: [defineArrayMember({type: 'reference', to: [{type: 'teamMember'}]})],
    validation: (rule) => rule.unique(),
  })

export default defineType({
  name: 'teamPage',
  title: 'Team page',
  type: 'document',
  fields: [
    peopleList(
      'trustees',
      'Board of Trustees',
      'Shown first on the Team page. Drag to change the order.',
    ),
    peopleList(
      'management',
      'Management Board',
      'Shown second on the Team page. Drag to change the order.',
    ),
  ],
  preview: {prepare: () => ({title: 'Team page'})},
})
