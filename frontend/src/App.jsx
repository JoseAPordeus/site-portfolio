import styled from 'styled-components'
import {
  profile,
  about,
  stats,
  experience,
  education,
  skillGroups,
  projects,
  contacts,
} from './data/portfolio.js'

const Page = styled.div`
  min-height: 100vh;
`

const Container = styled.div`
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 1.25rem;
`

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(6, 15, 30, 0.97);
  color: #fff;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
`

const HeaderInner = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 64px;
`

const Brand = styled.a`
  font-weight: 800;
  font-size: 1.05rem;
  letter-spacing: -0.02em;
  text-decoration: none;
  color: #fff;
  white-space: nowrap;

  span {
    color: var(--sky-400);
  }
`

const Nav = styled.nav`
  display: flex;
  gap: 0.25rem;
  flex-wrap: wrap;
  justify-content: flex-end;

  a {
    color: #cbd5e1;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 600;
    padding: 0.45rem 0.65rem;
    border-radius: 8px;

    &:hover {
      color: #fff;
      background: rgba(255, 255, 255, 0.1);
    }
  }

  @media (max-width: 640px) {
    a {
      padding: 0.4rem 0.45rem;
      font-size: 0.85rem;
    }
  }
`

const Hero = styled.section`
  background:
    radial-gradient(900px 480px at 85% -10%, rgba(56, 189, 248, 0.28), transparent 60%),
    radial-gradient(700px 420px at 0% 110%, rgba(37, 99, 235, 0.35), transparent 55%),
    linear-gradient(180deg, var(--navy-950), var(--navy-900));
  color: #fff;
  padding: 4.5rem 0 4rem;
`

const Badge = styled.p`
  display: inline-block;
  background: rgba(56, 189, 248, 0.14);
  border: 1px solid rgba(56, 189, 248, 0.45);
  color: #bae6fd;
  font-size: 0.85rem;
  font-weight: 700;
  padding: 0.4rem 0.8rem;
  border-radius: 999px;
  margin-bottom: 1.25rem;
`

const HeroName = styled.h1`
  font-size: clamp(2.3rem, 6vw, 3.8rem);
  line-height: 1.05;
  letter-spacing: -0.03em;
  margin-bottom: 1rem;
`

const HeroHeadline = styled.p`
  font-size: clamp(1.05rem, 2.6vw, 1.35rem);
  line-height: 1.5;
  color: #dbeafe;
  max-width: 820px;
  margin-bottom: 1rem;

  strong {
    color: #fff;
  }
`

const HeroMeta = styled.p`
  color: #94a3b8;
  font-size: 0.98rem;
  margin-bottom: 1.75rem;
`

const CtaRow = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
`

const ButtonPrimary = styled.a`
  display: inline-block;
  background: var(--blue-600);
  color: #fff;
  font-weight: 700;
  text-decoration: none;
  padding: 0.75rem 1.35rem;
  border-radius: 10px;

  &:hover {
    background: var(--blue-500);
  }
`

const ButtonGhost = styled.a`
  display: inline-block;
  border: 1px solid rgba(255, 255, 255, 0.35);
  color: #fff;
  font-weight: 700;
  text-decoration: none;
  padding: 0.75rem 1.35rem;
  border-radius: 10px;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`

const Section = styled.section`
  padding: 4rem 0;
`

const SectionAlt = styled(Section)`
  background: var(--slate-100);
`

const SectionLabel = styled.p`
  color: var(--blue-600);
  font-weight: 800;
  font-size: 0.85rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
`

const SectionTitle = styled.h2`
  font-size: clamp(1.7rem, 4vw, 2.3rem);
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin-bottom: 1rem;
`

const Lead = styled.p`
  color: var(--slate-700);
  font-size: 1.05rem;
  max-width: 760px;
`

const AboutText = styled.div`
  display: grid;
  gap: 1rem;
  max-width: 820px;
  color: var(--slate-700);
  font-size: 1.02rem;
  margin-bottom: 2rem;
`

const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;

  @media (max-width: 720px) {
    grid-template-columns: repeat(2, 1fr);
  }
`

const StatCard = styled.div`
  background: var(--white);
  border: 1px solid var(--slate-200);
  border-radius: var(--radius);
  padding: 1.25rem;
  box-shadow: var(--shadow);

  strong {
    display: block;
    font-size: 1.7rem;
    letter-spacing: -0.02em;
    color: var(--navy-900);
  }

  span {
    color: var(--slate-500);
    font-size: 0.9rem;
  }
`

const Timeline = styled.ol`
  list-style: none;
  display: grid;
  gap: 1.5rem;
  margin-top: 2rem;
  position: relative;
`

const TimelineItem = styled.li`
  background: var(--white);
  border: 1px solid var(--slate-200);
  border-left: 4px solid var(--blue-600);
  border-radius: var(--radius);
  padding: 1.5rem 1.5rem 1.25rem;
  box-shadow: var(--shadow);
`

const Role = styled.h3`
  font-size: 1.3rem;
  letter-spacing: -0.01em;
`

const CompanyLine = styled.p`
  color: var(--blue-600);
  font-weight: 700;
  margin: 0.15rem 0 0.25rem;
`

const MetaLine = styled.p`
  color: var(--slate-500);
  font-size: 0.92rem;
  margin-bottom: 1rem;
`

const Highlights = styled.ul`
  padding-left: 1.15rem;
  color: var(--slate-700);
  display: grid;
  gap: 0.45rem;
`

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
  margin-top: 2rem;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`

const Card = styled.article`
  background: var(--white);
  border: 1px solid var(--slate-200);
  border-radius: var(--radius);
  padding: 1.5rem;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`

const CardTitle = styled.h3`
  font-size: 1.2rem;
  letter-spacing: -0.01em;
  line-height: 1.3;
`

const Period = styled.span`
  display: inline-block;
  align-self: flex-start;
  background: var(--sky-100);
  color: var(--navy-800);
  font-size: 0.82rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
`

const CardText = styled.p`
  color: var(--slate-700);
  flex: 1;
`

const TagList = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`

const Tag = styled.li`
  background: var(--slate-100);
  border: 1px solid var(--slate-200);
  color: var(--navy-800);
  font-size: 0.82rem;
  font-weight: 600;
  padding: 0.3rem 0.6rem;
  border-radius: 999px;
`

const CardLink = styled.a`
  color: var(--blue-600);
  font-weight: 700;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`

const SkillGroup = styled.div`
  margin-top: 1.75rem;

  h3 {
    font-size: 1.05rem;
    margin-bottom: 0.75rem;
    color: var(--navy-900);
  }
`

const ContactSection = styled(Section)`
  background: var(--navy-950);
  color: #fff;

  ${SectionTitle} {
    color: #fff;
  }
`

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-top: 2rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

const ContactCard = styled.a`
  display: block;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: var(--radius);
  padding: 1.25rem;
  color: #fff;
  text-decoration: none;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  strong {
    display: block;
    font-size: 0.85rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--sky-400);
    margin-bottom: 0.3rem;
  }

  span {
    word-break: break-word;
  }
`

const Footer = styled.footer`
  background: var(--navy-950);
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  color: #94a3b8;
  padding: 1.5rem 0;
  font-size: 0.9rem;
`

const FooterInner = styled(Container)`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
`

function App() {
  return (
    <Page>
      <Header>
        <HeaderInner>
          <Brand href="#inicio">
            José Alisson <span>Araújo</span>
          </Brand>
          <Nav aria-label="Navegação principal">
            <a href="#sobre">Sobre</a>
            <a href="#experiencia">Experiência</a>
            <a href="#formacao">Formação</a>
            <a href="#habilidades">Habilidades</a>
            <a href="#projetos">Projetos</a>
            <a href="#contato">Contato</a>
          </Nav>
        </HeaderInner>
      </Header>

      <Hero id="inicio">
        <Container>
          <Badge>{profile.availability}</Badge>
          <HeroName>{profile.name}</HeroName>
          <HeroHeadline>
            Desenvolvedor <strong>Java Pleno</strong> | Spring Boot ·
            Microsserviços · AWS · Mensageria (SQS/Kafka) | Integrações
            financeiras: faturamento, cobrança e Serasa
          </HeroHeadline>
          <HeroMeta>
            {profile.currentRole} · {profile.location} ·{' '}
            {profile.workModes.join(' · ')}
          </HeroMeta>
          <CtaRow>
            <ButtonPrimary href="#contato">Entrar em contato</ButtonPrimary>
            <ButtonGhost href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </ButtonGhost>
            <ButtonGhost href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </ButtonGhost>
          </CtaRow>
        </Container>
      </Hero>

      <Section id="sobre">
        <Container>
          <SectionLabel>Sobre</SectionLabel>
          <SectionTitle>Backend Java em produção, com foco financeiro</SectionTitle>
          <AboutText>
            {about.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </AboutText>
          <StatGrid>
            {stats.map((stat) => (
              <StatCard key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </StatCard>
            ))}
          </StatGrid>
        </Container>
      </Section>

      <SectionAlt id="experiencia">
        <Container>
          <SectionLabel>Experiência</SectionLabel>
          <SectionTitle>Trajetória na Omnilink</SectionTitle>
          <Lead>
            Desenvolvedor backend na Omnilink, empresa de telemática e
            rastreamento veicular, em Campina Grande/PB.
          </Lead>
          <Timeline>
            {experience.map((job) => (
              <TimelineItem key={job.role}>
                <Role>{job.role}</Role>
                <CompanyLine>
                  {job.company} · {job.type}
                </CompanyLine>
                <MetaLine>
                  {job.period} · {job.location}
                </MetaLine>
                <Highlights>
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </Highlights>
              </TimelineItem>
            ))}
          </Timeline>
        </Container>
      </SectionAlt>

      <Section id="formacao">
        <Container>
          <SectionLabel>Formação</SectionLabel>
          <SectionTitle>Educação</SectionTitle>
          {education.map((item) => (
            <Card key={item.institution} style={{ marginTop: '2rem' }}>
              <CardTitle>{item.degree}</CardTitle>
              <CardText>{item.institution}</CardText>
              <Period>{item.period}</Period>
            </Card>
          ))}
        </Container>
      </Section>

      <SectionAlt id="habilidades">
        <Container>
          <SectionLabel>Habilidades</SectionLabel>
          <SectionTitle>Stack e tecnologias</SectionTitle>
          <Lead>
            Tecnologias usadas no trabalho na Omnilink e nos projetos
            pessoais, conforme o perfil do LinkedIn.
          </Lead>
          {skillGroups.map((group) => (
            <SkillGroup key={group.title}>
              <h3>{group.title}</h3>
              <TagList>
                {group.skills.map((skill) => (
                  <Tag key={skill}>{skill}</Tag>
                ))}
              </TagList>
            </SkillGroup>
          ))}
        </Container>
      </SectionAlt>

      <Section id="projetos">
        <Container>
          <SectionLabel>Projetos</SectionLabel>
          <SectionTitle>Projetos em destaque</SectionTitle>
          <Lead>
            Projetos pessoais em andamento, listados no perfil do LinkedIn.
          </Lead>
          <CardGrid>
            {projects.map((project) => (
              <Card key={project.title}>
                <Period>{project.period}</Period>
                <CardTitle>{project.title}</CardTitle>
                <CardText>{project.description}</CardText>
                <TagList>
                  {project.tech.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </TagList>
                {project.codeUrl ? (
                  <CardLink href={project.codeUrl} target="_blank" rel="noreferrer">
                    Ver código no GitHub →
                  </CardLink>
                ) : null}
              </Card>
            ))}
          </CardGrid>
        </Container>
      </Section>

      <ContactSection id="contato">
        <Container>
          <SectionLabel>Contato</SectionLabel>
          <SectionTitle>Vamos conversar?</SectionTitle>
          <Lead style={{ color: '#cbd5e1' }}>
            Disponível para oportunidades — apenas recrutadores. Presencial,
            híbrido ou remoto.
          </Lead>
          <ContactGrid>
            {contacts.map((contact) => (
              <ContactCard
                key={contact.label}
                href={contact.href}
                target={contact.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
              >
                <strong>{contact.label}</strong>
                <span>{contact.value}</span>
              </ContactCard>
            ))}
          </ContactGrid>
        </Container>
      </ContactSection>

      <Footer>
        <FooterInner>
          <span>© 2026 José Alisson Araújo</span>
          <span>Campina Grande, Paraíba, Brasil</span>
        </FooterInner>
      </Footer>
    </Page>
  )
}

export default App
