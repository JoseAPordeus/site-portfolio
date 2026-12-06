import { useEffect, useRef, useState } from 'react'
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
  max-width: var(--container);
  margin: 0 auto;
  padding: 0 1.25rem;
`

const SkipLink = styled.a`
  position: absolute;
  left: 1rem;
  top: 0;
  z-index: 30;
  background: var(--navy-950);
  color: var(--on-dark);
  padding: 0.75rem 1.25rem;
  border-radius: var(--radius-sm);
  font-weight: 700;
  text-decoration: none;
  transform: translateY(-200%);

  &:focus-visible {
    transform: translateY(0.75rem);
  }
`

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--overlay-navy-97);
  color: var(--on-dark);
  border-bottom: 1px solid var(--overlay-white-12);
`

const HeaderInner = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: var(--header-height);
`

const Brand = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: var(--touch-target);
  font-weight: 800;
  font-size: 1.05rem;
  letter-spacing: -0.02em;
  text-decoration: none;
  color: var(--on-dark);
  white-space: nowrap;

  span {
    color: var(--sky-400);
  }

  &:active {
    opacity: 0.8;
  }
`

const MenuButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: var(--touch-target);
  min-width: var(--touch-target);
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--overlay-white-16);
  background: transparent;
  color: var(--on-dark);
  font-family: var(--font-sans);
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: var(--overlay-white-10);
  }

  &:active {
    background: var(--overlay-white-16);
  }

  @media (min-width: 40em) {
    display: none;
  }
`

const MenuIcon = styled.span`
  display: inline-flex;
  flex-direction: column;
  gap: 0.3rem;

  span {
    display: block;
    width: 1.25rem;
    height: 0.125rem;
    background: currentColor;
    border-radius: var(--radius-pill);
  }
`

const Nav = styled.nav`
  display: ${(props) => (props.$open ? 'flex' : 'none')};
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  flex-direction: column;
  align-items: stretch;
  gap: 0.25rem;
  background: var(--navy-950);
  border-bottom: 1px solid var(--overlay-white-12);
  padding: 0.5rem 1.25rem 1rem;

  a {
    display: flex;
    align-items: center;
    min-height: var(--touch-target);
    color: var(--on-dark-muted);
    text-decoration: none;
    font-size: 0.95rem;
    font-weight: 600;
    padding: 0.65rem 0.75rem;
    border-radius: var(--radius-sm);

    &:hover {
      color: var(--on-dark);
      background: var(--overlay-white-10);
    }

    &:active {
      background: var(--overlay-white-16);
    }
  }

  @media (min-width: 40em) {
    display: flex;
    position: static;
    flex-direction: row;
    align-items: center;
    gap: 0.25rem;
    background: transparent;
    border-bottom: none;
    padding: 0;

    a {
      font-size: 0.9rem;
      padding: 0.65rem;
    }
  }
`

const Hero = styled.section`
  background:
    radial-gradient(
      var(--hero-glow-lg-x) var(--hero-glow-lg-y) at 85% -10%,
      var(--hero-glow-sky),
      transparent 60%
    ),
    radial-gradient(
      var(--hero-glow-md-x) var(--hero-glow-md-y) at 0% 110%,
      var(--hero-glow-blue),
      transparent 55%
    ),
    linear-gradient(180deg, var(--navy-950), var(--navy-900));
  color: var(--on-dark);
  padding: 3.5rem 0 3rem;

  @media (min-width: 40em) {
    padding: 4.5rem 0 4rem;
  }
`

const Monogram = styled.div`
  display: grid;
  place-items: center;
  width: 3.5rem;
  height: 3.5rem;
  margin-bottom: 1.5rem;
  border: 1px solid var(--overlay-sky-border);
  border-radius: var(--radius-md);
  background: var(--overlay-sky);
  color: var(--sky-200);
  font-family: var(--font-mono);
  font-size: 1.5rem;
  font-weight: 700;
`

const Badge = styled.p`
  display: inline-block;
  background: var(--overlay-sky);
  border: 1px solid var(--overlay-sky-border);
  color: var(--sky-200);
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.4rem 0.8rem;
  border-radius: var(--radius-pill);
  margin-bottom: 1.25rem;
`

const HeroName = styled.h1`
  font-size: clamp(2.3rem, 6vw, 3.8rem);
  line-height: 1.05;
  letter-spacing: -0.03em;
  text-wrap: balance;
  margin-bottom: 1rem;
`

const HeroHeadline = styled.p`
  font-size: clamp(1.05rem, 2.6vw, 1.35rem);
  line-height: 1.5;
  color: var(--sky-100);
  max-width: var(--measure);
  margin-bottom: 1rem;

  strong {
    color: var(--on-dark);
  }
`

const HeroTech = styled.p`
  font-family: var(--font-mono);
  font-size: 0.95rem;
  color: var(--sky-200);
  margin-bottom: 1rem;
`

const HeroMeta = styled.p`
  color: var(--on-dark-faint);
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
  color: var(--on-dark);
  font-weight: 700;
  text-decoration: none;
  padding: 0.75rem 1.35rem;
  border-radius: var(--radius-md);

  &:hover {
    background: var(--blue-500);
  }

  &:active {
    background: var(--blue-700);
  }
`

const ButtonGhost = styled.a`
  display: inline-block;
  border: 1px solid var(--overlay-white-35);
  color: var(--on-dark);
  font-weight: 700;
  text-decoration: none;
  padding: 0.75rem 1.35rem;
  border-radius: var(--radius-md);

  &:hover {
    background: var(--overlay-white-10);
  }

  &:active {
    background: var(--overlay-white-16);
  }
`

const HeroLinks = styled.div`
  display: flex;
  gap: 1.25rem;
  flex-wrap: wrap;
  margin-top: 1.25rem;
`

const TextLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: var(--touch-target);
  color: var(--sky-200);
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:active {
    color: var(--sky-400);
  }
`

const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`

const Section = styled.section`
  padding: var(--section-dense) 0;
`

const SectionCompact = styled(Section)`
  padding: var(--section-compact) 0;
`

const SectionLabel = styled.p`
  color: var(--label);
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
`

const SectionTitle = styled.h2`
  font-size: clamp(1.7rem, 4vw, 2.3rem);
  letter-spacing: -0.02em;
  line-height: 1.15;
  text-wrap: balance;
  margin-bottom: 1rem;
`

const SectionAlt = styled(Section)`
  background: var(--surface-alt);

  ${SectionLabel} {
    color: var(--label-alt);
  }
`

const Lead = styled.p`
  color: ${(props) => (props.$light ? 'var(--on-dark-muted)' : 'var(--text-muted)')};
  font-size: 1.05rem;
  max-width: var(--measure);
`

const AboutText = styled.div`
  display: grid;
  gap: 1rem;
  max-width: var(--measure);
  color: var(--text-muted);
  font-size: 1.02rem;
  margin-bottom: 2rem;
`

const StatLine = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem 2.5rem;
  margin-top: 2.5rem;
  padding-top: 1.75rem;
  border-top: 1px solid var(--border);
`

const StatItem = styled.div`
  border-left: 1px solid var(--border);
  padding-left: 1.25rem;

  &:first-child {
    border-left: none;
    padding-left: 0;
  }

  dt {
    font-family: var(--font-mono);
    font-size: 1.7rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
    color: var(--text);
  }

  dd {
    color: var(--text-faint);
    font-size: 0.9rem;
  }
`

const Timeline = styled.ol`
  list-style: none;
  display: grid;
  gap: 2rem;
  margin-top: 2rem;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 0.3125rem;
    top: 0.5rem;
    bottom: 0.5rem;
    width: var(--rail);
    background: var(--border-strong);
  }
`

const JobRow = styled.li`
  position: relative;
  display: grid;
  gap: 0.75rem;
  padding-left: 2rem;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.6rem;
    width: var(--dot);
    height: var(--dot);
    border-radius: 50%;
    background: var(--accent);
    border: 0.125rem solid var(--surface-alt);
  }

  @media (min-width: 45em) {
    grid-template-columns: 11rem 1fr;
    gap: 1.5rem;
  }
`

const JobPeriod = styled.span`
  font-family: var(--font-mono);
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-faint);
  padding-top: 0.35rem;
`

const Role = styled.h3`
  font-size: 1.3rem;
  letter-spacing: -0.01em;
`

const CompanyLine = styled.p`
  color: var(--accent);
  font-weight: 700;
  margin: 0.15rem 0 0.25rem;
`

const MetaLine = styled.p`
  color: var(--text-faint);
  font-size: 0.92rem;
  margin-bottom: 1rem;
`

const Highlights = styled.ul`
  padding-left: 1.15rem;
  color: var(--text-muted);
  display: grid;
  gap: 0.45rem;
`

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-top: 2rem;

  @media (min-width: 45em) {
    grid-template-columns: repeat(2, 1fr);
  }
`

const Card = styled.article`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  &:hover {
    box-shadow: var(--shadow-sm);
  }
`

const CardLead = styled(Card)`
  @media (min-width: 45em) {
    grid-column: 1 / -1;
  }
`

const CardTitle = styled.h3`
  font-size: 1.2rem;
  letter-spacing: -0.01em;
  line-height: 1.3;
`

const Period = styled.span`
  display: inline-block;
  align-self: flex-start;
  background: var(--pill-bg);
  color: var(--pill-text);
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 600;
  padding: 0.25rem 0.6rem;
  border-radius: var(--radius-pill);
`

const CardText = styled.p`
  color: var(--text-muted);
  flex: 1;
`

const TagList = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`

const Tag = styled.li`
  background: var(--tag-bg);
  border: 1px solid var(--border);
  color: var(--tag-text);
  font-size: 0.82rem;
  font-weight: 600;
  padding: 0.3rem 0.6rem;
  border-radius: var(--radius-pill);
`

const CardFooter = styled.div`
  display: flex;
  align-items: center;
  min-height: var(--touch-target);
  margin-top: auto;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border);
`

const CardLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: var(--touch-target);
  color: var(--accent);
  font-weight: 700;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:active {
    color: var(--accent-strong);
  }
`

const SkillsIndex = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
  margin-top: 2rem;

  @media (min-width: 40em) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.75rem 2rem;
  }

  @media (min-width: 60em) {
    grid-template-columns: repeat(3, 1fr);
  }
`

const SkillGroup = styled.div`
  h3 {
    font-family: var(--font-mono);
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 0.75rem;
    color: var(--text-faint);
  }
`

const EducationRow = styled.div`
  display: grid;
  gap: 0.25rem;
  margin-top: 2rem;
  padding: 1.5rem 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);

  @media (min-width: 45em) {
    grid-template-columns: 1fr auto;
    align-items: baseline;
    gap: 0.25rem 2rem;
  }
`

const EducationTitle = styled.h3`
  font-size: 1.3rem;
  letter-spacing: -0.01em;
`

const EducationDegree = styled.p`
  color: var(--text-muted);
`

const EducationPeriod = styled.span`
  font-family: var(--font-mono);
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-faint);
`

const ContactSection = styled(Section)`
  background: var(--navy-950);
  color: var(--on-dark);
  border-top: 1px solid var(--overlay-white-12);

  ${SectionTitle} {
    color: var(--on-dark);
  }

  ${SectionLabel} {
    color: var(--sky-400);
  }
`

const ContactList = styled.ul`
  list-style: none;
  margin-top: 2rem;
  border-bottom: 1px solid var(--overlay-white-14);
`

const ContactRow = styled.li`
  border-top: 1px solid var(--overlay-white-14);
`

const ContactLink = styled.a`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  justify-content: center;
  min-height: var(--touch-row);
  padding: 1rem 0.25rem;
  color: var(--on-dark);
  text-decoration: none;

  &:hover {
    background: var(--overlay-white-06);
  }

  &:active {
    background: var(--overlay-white-10);
  }

  strong {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--sky-400);
  }

  span {
    word-break: break-word;
  }

  @media (min-width: 40em) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
  }
`

const Footer = styled.footer`
  background: var(--navy-950);
  border-top: 1px solid var(--overlay-white-12);
  color: var(--on-dark-faint);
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
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <Page>
      <SkipLink href="#conteudo">Pular para o conteúdo</SkipLink>
      <Header>
        <HeaderInner>
          <Brand href="#inicio">
            José Alisson <span>Araújo</span>
          </Brand>
          <MenuButton
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon aria-hidden="true">
              <span />
              <span />
              <span />
            </MenuIcon>
            Menu
          </MenuButton>
          <Nav id="menu-principal" aria-label="Navegação principal" $open={menuOpen}>
            <a href="#sobre" onClick={() => setMenuOpen(false)}>
              Sobre
            </a>
            <a href="#experiencia" onClick={() => setMenuOpen(false)}>
              Experiência
            </a>
            <a href="#formacao" onClick={() => setMenuOpen(false)}>
              Formação
            </a>
            <a href="#habilidades" onClick={() => setMenuOpen(false)}>
              Habilidades
            </a>
            <a href="#projetos" onClick={() => setMenuOpen(false)}>
              Projetos
            </a>
            <a href="#contato" onClick={() => setMenuOpen(false)}>
              Contato
            </a>
          </Nav>
        </HeaderInner>
      </Header>

      <main id="conteudo">
        <Hero id="inicio">
          <Container>
            <Monogram className="anim-rise anim-rise-0" aria-hidden="true">
              JA
            </Monogram>
            <Badge className="anim-rise anim-rise-0">
              Integrações financeiras: faturamento, cobrança e Serasa
            </Badge>
            <HeroName className="anim-rise anim-rise-1">{profile.name}</HeroName>
            <HeroHeadline className="anim-rise anim-rise-2">
              Desenvolvedor <strong>Java Pleno</strong> que constrói sistemas
              de faturamento, cobrança e integração com Serasa em produção na
              Omnilink.
            </HeroHeadline>
            <HeroTech className="anim-rise anim-rise-3">
              Spring Boot · Microsserviços · AWS · SQS / Kafka
            </HeroTech>
            <HeroMeta className="anim-rise anim-rise-3">{profile.location}</HeroMeta>
            <CtaRow className="anim-rise anim-rise-4">
              <ButtonPrimary href="#projetos">Ver projetos em destaque</ButtonPrimary>
              <ButtonGhost href="#contato">Entrar em contato</ButtonGhost>
            </CtaRow>
            <HeroLinks className="anim-rise anim-rise-4">
              <TextLink href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
                <VisuallyHidden> (abre em nova aba)</VisuallyHidden>
              </TextLink>
              <TextLink href={profile.github} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
                <VisuallyHidden> (abre em nova aba)</VisuallyHidden>
              </TextLink>
            </HeroLinks>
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
            <StatLine>
              {stats.map((stat) => (
                <StatItem key={stat.label}>
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </StatItem>
              ))}
            </StatLine>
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
                <JobRow key={job.role}>
                  <JobPeriod>{job.period}</JobPeriod>
                  <div>
                    <Role>{job.role}</Role>
                    <CompanyLine>
                      {job.company} · {job.type}
                    </CompanyLine>
                    <MetaLine>{job.location}</MetaLine>
                    <Highlights>
                      {job.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </Highlights>
                  </div>
                </JobRow>
              ))}
            </Timeline>
          </Container>
        </SectionAlt>

        <SectionCompact id="formacao">
          <Container>
            <SectionTitle>Formação</SectionTitle>
            <Lead>Concluindo Ciência da Computação na UFCG.</Lead>
            {education.map((item) => (
              <EducationRow key={item.institution}>
                <div>
                  <EducationTitle>{item.institution}</EducationTitle>
                  <EducationDegree>{item.degree}</EducationDegree>
                </div>
                <EducationPeriod>{item.period}</EducationPeriod>
              </EducationRow>
            ))}
          </Container>
        </SectionCompact>

        <SectionAlt id="habilidades">
          <Container>
            <SectionLabel>Habilidades</SectionLabel>
            <SectionTitle>Stack e tecnologias</SectionTitle>
            <Lead>
              Tecnologias usadas no trabalho na Omnilink e nos projetos
              pessoais.
            </Lead>
            <SkillsIndex>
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
            </SkillsIndex>
          </Container>
        </SectionAlt>

        <Section id="projetos">
          <Container>
            <SectionLabel>Projetos</SectionLabel>
            <SectionTitle>Projetos em destaque</SectionTitle>
            <Lead>Projetos pessoais em andamento.</Lead>
            <CardGrid>
              {projects.map((project, index) => {
                const CardComponent = index === 0 ? CardLead : Card
                return (
                  <CardComponent key={project.title}>
                    <Period>{project.period}</Period>
                    <CardTitle>{project.title}</CardTitle>
                    <CardText>{project.description}</CardText>
                    <TagList>
                      {project.tech.map((tech) => (
                        <Tag key={tech}>{tech}</Tag>
                      ))}
                    </TagList>
                    <CardFooter>
                      {project.codeUrl ? (
                        <CardLink
                          href={project.codeUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Ver código do ${project.title} no GitHub`}
                        >
                          Ver código no GitHub{' '}
                          <span aria-hidden="true">→</span>
                          <VisuallyHidden> (abre em nova aba)</VisuallyHidden>
                        </CardLink>
                      ) : null}
                    </CardFooter>
                  </CardComponent>
                )
              })}
            </CardGrid>
          </Container>
        </Section>

        <ContactSection id="contato">
          <Container>
            <SectionLabel>Contato</SectionLabel>
            <SectionTitle>Vamos conversar?</SectionTitle>
            <Lead $light>
              Disponível para oportunidades — apenas recrutadores. Presencial,
              híbrido ou remoto.
            </Lead>
            <ContactList>
              {contacts.map((contact) => {
                const isExternal = !contact.href.startsWith('mailto:')
                return (
                  <ContactRow key={contact.label}>
                    <ContactLink
                      href={contact.href}
                      target={isExternal ? '_blank' : undefined}
                      rel="noreferrer"
                    >
                      <strong>{contact.label}</strong>
                      <span>
                        {contact.value}
                        {isExternal ? (
                          <>
                            {' '}
                            <span aria-hidden="true">↗</span>
                            <VisuallyHidden> (abre em nova aba)</VisuallyHidden>
                          </>
                        ) : null}
                      </span>
                    </ContactLink>
                  </ContactRow>
                )
              })}
            </ContactList>
          </Container>
        </ContactSection>
      </main>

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
