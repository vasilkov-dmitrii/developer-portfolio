import React from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import '../works-page-selector/work-page/work-page.scss'
import './solution-page.scss'
import { FlowDiagram } from '../../components/flow-diagram'
import { worksConfig } from '../../data/projects'
import { solutions } from '../../data/solutions'
import { Routes, SOLUTIONS_ROUTE, solutionPath } from '../../routes'

const sectionState = { section: SOLUTIONS_ROUTE }

const BackLink = () => (
    <Link to={Routes.MAIN} state={sectionState} className="case_back">
        ← All solutions
    </Link>
)

type BlockProps = {
    step: number
    title: string
    wide?: React.ReactNode
    children: React.ReactNode
}

const Block = ({ step, title, wide, children }: BlockProps) => (
    <section className="sol_block">
        <div className="sol_block_head">
            <span className="sol_block_num" aria-hidden="true">
                {String(step).padStart(2, '0')}
            </span>
            <h2>{title}</h2>
        </div>
        <div className="sol_block_body">{children}</div>
        {wide && <div className="sol_block_wide">{wide}</div>}
    </section>
)

export const SolutionPage = () => {
    const { slug } = useParams()
    const index = solutions.findIndex((item) => item.slug === slug)

    if (index < 0) {
        return <Navigate to={Routes.MAIN} state={sectionState} replace />
    }

    const solution = solutions[index]
    const { problem, approach, process, result } = solution
    const { diagram } = solution.solution
    const next =
        solutions.length > 1
            ? solutions[(index + 1) % solutions.length]
            : undefined
    const project = worksConfig.find(
        (item) => item.linkTo && item.linkTo === solution.relatedProject
    )

    return (
        <main id="content" className="case">
            <article className="case_inner">
                <nav className="case_top" aria-label="Breadcrumb">
                    <BackLink />
                    <p className="case_path" aria-hidden="true">
                        <span>~</span>
                        <span>{SOLUTIONS_ROUTE}</span>
                        <span className="current">{slug}</span>
                    </p>
                </nav>

                <header className="case_header">
                    <p className="sol_eyebrow">Solution story</p>
                    <h1>{solution.title}</h1>
                    <p className="case_lead">{solution.summary}</p>
                    <div className="case_meta">
                        <div>
                            <span className="case_meta_label">Company</span>
                            <span>{solution.company}</span>
                        </div>
                        <div>
                            <span className="case_meta_label">Role</span>
                            <span>{solution.role}</span>
                        </div>
                        <div>
                            <span className="case_meta_label">Area</span>
                            <span>{solution.area}</span>
                        </div>
                        <div>
                            <span className="case_meta_label">Year</span>
                            <span>{solution.year}</span>
                        </div>
                    </div>
                </header>

                <aside className="sol_plain">
                    <h2>In plain words</h2>
                    <p>{solution.plain}</p>
                </aside>

                <div className="sol_blocks">
                    <Block step={1} title="Problem">
                        {problem.conflict && (
                            <div className="sol_conflict">
                                <p className="sol_conflict_side">
                                    <strong>
                                        {problem.conflict.left.label}
                                    </strong>
                                    <span>{problem.conflict.left.note}</span>
                                </p>
                                <span
                                    className="sol_conflict_x"
                                    role="img"
                                    aria-label="does not work with"
                                >
                                    ✕
                                </span>
                                <p className="sol_conflict_side">
                                    <strong>
                                        {problem.conflict.right.label}
                                    </strong>
                                    <span>{problem.conflict.right.note}</span>
                                </p>
                            </div>
                        )}
                        {problem.text.map((text) => (
                            <p key={text}>{text}</p>
                        ))}
                    </Block>

                    <Block step={2} title="Approach">
                        <p className="sol_lead">{approach.lead}</p>
                        {approach.text.map((text) => (
                            <p key={text}>{text}</p>
                        ))}
                    </Block>

                    <Block step={3} title="Process">
                        <ol className="sol_steps">
                            {process.map((item) => (
                                <li className="sol_step" key={item.title}>
                                    <h3>{item.title}</h3>
                                    <p>{item.text}</p>
                                </li>
                            ))}
                        </ol>
                    </Block>

                    <Block
                        step={4}
                        title="Solution"
                        wide={diagram && <FlowDiagram diagram={diagram} />}
                    >
                        <p className="sol_lead">{solution.solution.lead}</p>
                        {solution.solution.text.map((text) => (
                            <p key={text}>{text}</p>
                        ))}
                    </Block>

                    <Block step={5} title="Result">
                        <p className="case_outcome sol_outcome">
                            {result.outcome}
                        </p>
                        <ul className="sol_points">
                            {result.points.map((point) => (
                                <li key={point}>{point}</li>
                            ))}
                        </ul>
                    </Block>

                    <Block step={6} title="My contribution">
                        <ul className="case_list">
                            {solution.contribution.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                        <ul className="case_stack sol_stack" aria-label="Stack">
                            {solution.stack.map((item) => (
                                <li key={item} className="chip">
                                    {item}
                                </li>
                            ))}
                        </ul>
                        {project && (
                            <p className="sol_related">
                                Part of the project:{' '}
                                <Link
                                    to={`/${project.linkTo}`}
                                    className="text_link"
                                >
                                    {project.name}
                                </Link>
                            </p>
                        )}
                    </Block>
                </div>

                <footer className="case_footer">
                    <BackLink />
                    {next && (
                        <Link
                            to={solutionPath(next.slug)}
                            className="case_next"
                        >
                            <span>Next solution</span>
                            {next.title} →
                        </Link>
                    )}
                </footer>
            </article>
        </main>
    )
}
