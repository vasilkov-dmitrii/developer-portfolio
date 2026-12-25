import React from 'react'
import './flow-diagram.scss'
import type { SolutionDiagram } from '../../data/solutions'

export const FlowDiagram = ({ diagram }: { diagram: SolutionDiagram }) => {
    const { nodes, links } = diagram
    const total = links.length * 2
    // A round trip: out along every link, then back in reverse order
    const steps = [
        ...links.map((link) => link.forward),
        ...[...links].reverse().map((link) => link.back),
    ]

    return (
        <figure className="flow">
            <figcaption className="flow_title">{diagram.title}</figcaption>
            <div className="flow_track" role="img" aria-label={diagram.alt}>
                {nodes.map((node, index) => {
                    const link = links[index]
                    return (
                        <React.Fragment key={node.title}>
                            <div className={`flow_node flow_node_${node.kind}`}>
                                <p className="flow_node_note">{node.note}</p>
                                <p className="flow_node_title">
                                    {node.title}
                                    <span className="flow_tag">{node.tag}</span>
                                </p>
                                <ul className="flow_node_items">
                                    {node.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                            {link && (
                                <div className="flow_link">
                                    <p className="flow_hop flow_hop_forward">
                                        <span className="flow_num">
                                            {index + 1}
                                        </span>
                                        {link.forward.label}
                                    </p>
                                    <span className="flow_via">{link.via}</span>
                                    <p className="flow_hop flow_hop_back">
                                        <span className="flow_num">
                                            {total - index}
                                        </span>
                                        {link.back.label}
                                    </p>
                                </div>
                            )}
                        </React.Fragment>
                    )
                })}
            </div>
            <ol className="flow_legend">
                {steps.map((step, index) => (
                    <li
                        key={step.text}
                        className={
                            index < links.length
                                ? 'flow_step_forward'
                                : 'flow_step_back'
                        }
                    >
                        <span className="flow_num" aria-hidden="true">
                            {index + 1}
                        </span>
                        <p>{step.text}</p>
                    </li>
                ))}
            </ol>
        </figure>
    )
}
