import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import App from '@/App';
import NotFoundView from '@/views/navigation/NotFoundView';
import MenuView from '@/views/navigation/MenuView';
import AddNoteView from '@/views/notes/AddNoteView';
import EditNoteView from '@/views/notes/EditNoteView';
import NotesView from '@/views/notes/NotesView';
import NoteView from '@/views/notes/NoteView';
import AddTagView from '@/views/tags/AddTagView';
import EditTagView from '@/views/tags/EditTagView';
import TagsView from '@/views/tags/TagsView';
import TagView from '@/views/tags/TagView';

// `handle.name` sustituye al "name" de las rutas de Vue Router;
// el Navbar lo lee con useMatches().
const routes: RouteObject[] = [
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <MenuView />, handle: { name: 'menu' } },
      { path: 'notes/add', element: <AddNoteView />, handle: { name: 'add-note' } },
      { path: 'notes/:id', element: <NoteView />, handle: { name: 'note' } },
      { path: 'notes/edit/:id', element: <EditNoteView />, handle: { name: 'edit-note' } },
      { path: 'notes', element: <NotesView />, handle: { name: 'notes' } },
      { path: 'tags/add', element: <AddTagView />, handle: { name: 'add-tag' } },
      { path: 'tags/:id', element: <TagView />, handle: { name: 'tag' } },
      { path: 'tags/edit/:id', element: <EditTagView />, handle: { name: 'edit-tag' } },
      { path: 'tags', element: <TagsView />, handle: { name: 'tags' } },
      { path: '*', element: <NotFoundView />, handle: { name: 'no-encontrado' } }
    ]
  }
];

const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL
});

export default router;
