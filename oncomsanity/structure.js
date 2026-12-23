// Sidebar layout for the editor. Website pages that exist once (like the
// Team page) open directly as a single document instead of a list.
export const singletonTypes = new Set(['teamPage'])

export const structure = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Team page')
        .id('teamPage')
        .child(S.document().schemaType('teamPage').documentId('teamPage').title('Team page')),
      S.documentTypeListItem('teamMember').title('People'),
      S.divider(),
      S.documentTypeListItem('post').title('Blog posts'),
      S.documentTypeListItem('author').title('Blog authors'),
      S.documentTypeListItem('category').title('Blog categories'),
    ])
