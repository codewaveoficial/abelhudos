import { HashRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { Shell } from './components/site'
import { HomePage, SpeciesDetailPage, SpeciesPage } from './pages/catalog'
import { CuriositiesPage, DiaryPage, MeliponiculturePage, ProjectPage } from './pages/community'
import { ContactPage, NotFoundPage, PrivacyPage, QrNoticePage } from './pages/system'
import { BeePrimerPage } from './pages/beePrimer'
import { CuriosityArticlePage } from './pages/articles'
import { PlantsPage, PlantGuideDetailRoute } from './pages/plantsGuide'
import './styles.css'

function SpeciesRoute() {
  const { slug = '' } = useParams()
  return <SpeciesDetailPage slug={slug} />
}

function GuideRoute() {
  const { slug = '' } = useParams()
  return <MeliponiculturePage slug={slug} />
}

function CuriosityRoute() {
  const { slug = '' } = useParams()
  return <CuriositiesPage slug={slug} />
}

function ArticleRoute() {
  const { slug = '' } = useParams()
  return <CuriosityArticlePage slug={slug} />
}

function PlantSlugRoute() {
  const { slug = '' } = useParams()
  return <PlantGuideDetailRoute slug={slug} />
}

export default function App() {
  return (
    <HashRouter>
      <Shell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/conheca-as-abelhas" element={<SpeciesPage />} />
          <Route path="/abelhas/:slug" element={<SpeciesRoute />} />
          <Route path="/abelhas-sem-ferrao" element={<BeePrimerPage />} />
          <Route path="/meliponicultura" element={<MeliponiculturePage />} />
          <Route path="/meliponicultura/:slug" element={<GuideRoute />} />
          <Route path="/plantas-para-abelhas" element={<PlantsPage />} />
          <Route path="/plantas" element={<Navigate to="/plantas-para-abelhas" replace />} />
          <Route path="/plantas/:slug" element={<PlantSlugRoute />} />
          <Route path="/curiosidades" element={<CuriositiesPage />} />
          <Route path="/curiosidades/:slug" element={<CuriosityRoute />} />
          <Route path="/artigos/:slug" element={<ArticleRoute />} />
          <Route path="/diario" element={<DiaryPage />} />
          <Route path="/nosso-projeto" element={<ProjectPage />} />
          <Route path="/contato" element={<ContactPage />} />
          <Route path="/privacidade" element={<PrivacyPage />} />
          <Route path="/aviso-iscas" element={<QrNoticePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Shell>
    </HashRouter>
  )
}
