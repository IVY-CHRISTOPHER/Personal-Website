/**
 * @param {object} props
 * @param {string} props.id
 * @param {string} props.initials
 * @param {string} props.caption
 * @param {string} props.title
 * @param {string} props.description
 * @param {string} props.stack
 * @param {string} props.contributionLabel
 * @param {string} props.contribution
 * @param {string} props.challenge
 * @param {string} props.githubUrl
 */
// The component's internal data contract is documented above.
// eslint-disable-next-line react/prop-types
const FeaturedWork = ({ id, initials, caption, title, description, stack, contributionLabel, contribution, challenge, githubUrl }) => {
    return (
        <section className="featured-work" aria-labelledby={id}>
            <figure className="featured-work-visual">
                <div className="featured-work-screenshot-placeholder">
                    <span aria-hidden="true">{initials}</span>
                    <p>Screenshot placeholder</p>
                </div>
                <figcaption>{caption}</figcaption>
            </figure>
            <div className="featured-work-copy">
                <p className="eyebrow">Featured Work</p>
                <h3 id={id}>{title}</h3>
                <p className="featured-work-description">{description}</p>
                <div className="featured-work-details">
                    <div>
                        <h4>Software stack</h4>
                        <p>{stack}</p>
                    </div>
                    <div>
                        <h4>{contributionLabel}</h4>
                        <p>{contribution}</p>
                    </div>
                    <div>
                        <h4>A challenge I worked through</h4>
                        <p>{challenge}</p>
                    </div>
                </div>
                <a className="button button-primary featured-work-link" href={githubUrl} target="_blank" rel="noreferrer">
                    Look at the Code <span aria-hidden="true">↗</span>
                </a>
            </div>
        </section>
    )
}

export default FeaturedWork
