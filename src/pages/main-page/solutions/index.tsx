import React from 'react'
import { Link } from 'react-router-dom'
import './solutions.scss'
import { solutions, type Solution } from '../../../data/solutions'
import { solutionPath } from '../../../routes'

const CARD_STACK_SIZE = 4

const FlowArrow = () => (
    <svg
        className="sol_card_arrow"
        viewBox="0 0 24 12"
        width="24"
        height="12"
        aria-hidden="true"
    >
        <path
            d="M1 6h22M5 2 1 6l4 4M19 2l4 4-4 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

const SolutionCard = ({ solution }: { solution: Solution }) => (
    <li className="sol_card">
        <div className="sol_card_head">
            <div className="sol_card_heading">
                <p className="sol_card_meta">
                    {solution.company} · {solution.area}
                </p>
                <h3 className="sol_card_title">
                    <Link
                        to={solutionPath(solution.slug)}
                        className="sol_card_link"
                    >
                        {solution.title}
                    </Link>
                </h3>
            </div>
            {solution.solution.diagram && (
                <ul className="sol_card_flow" aria-label="How it is built">
                    {solution.solution.diagram.nodes.map((node, index) => (
                        <li key={node.title}>
                            {index > 0 && <FlowArrow />}
                            <span
                                className={`sol_card_node sol_card_node_${node.kind}`}
                            >
                                <strong>{node.title}</strong>
                                <span>{node.tag}</span>
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
        <dl className="sol_card_steps">
            <div className="sol_card_step sol_card_step_problem">
                <dt>Problem</dt>
                <dd>{solution.card.problem}</dd>
            </div>
            <div className="sol_card_step sol_card_step_solution">
                <dt>Solution</dt>
                <dd>{solution.card.solution}</dd>
            </div>
            <div className="sol_card_step sol_card_step_result">
                <dt>Result</dt>
                <dd>{solution.card.result}</dd>
            </div>
        </dl>
        <div className="sol_card_foot">
            <ul className="sol_card_stack" aria-label="Stack">
                {solution.stack.slice(0, CARD_STACK_SIZE).map((tech) => (
                    <li key={tech} className="chip">
                        {tech}
                    </li>
                ))}
            </ul>
            <span className="sol_card_action" aria-hidden="true">
                Read the story →
            </span>
        </div>
    </li>
)

export const Solutions = () => {
    return (
        <section className="section" id="solutions" tabIndex={-1}>
            <div className="section_inner">
                <h2>Solutions</h2>
                <p className="section_lead">
                    Hard problems from real projects and how I solved them. Each
                    story follows the same path: problem, approach, result.
                </p>
                <ul className="sol_list">
                    {solutions.map((solution) => (
                        <SolutionCard key={solution.slug} solution={solution} />
                    ))}
                </ul>
            </div>
        </section>
    )
}
