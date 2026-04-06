import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Mentors } from './pages/Mentors';
import { MentorProfile } from './pages/MentorProfile';
import { Resources } from './pages/Resources';
import { Internships } from './pages/Internships';
import { Training } from './pages/Training';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="mentors" element={<Mentors />} />
          <Route path="mentors/:id" element={<MentorProfile />} />
          <Route path="resources" element={<Resources />} />
          <Route path="internships" element={<Internships />} />
          <Route path="training" element={<Training />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
