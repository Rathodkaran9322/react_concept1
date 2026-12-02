import React from "react"

const Accordian = ({id,title,content}) => {
    return(
        <div>
            <div className="accordion" id={`accordian-${id}`}>
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target={`#collapseOne-${id}`} aria-expanded="true" aria-controls={`collapseOne-${id}`}>
                            {title}
                        </button>
                    </h2>
                    <div id={`collapseOne-${id}`} className="accordion-collapse collapse show" data-bs-parent={`#accordian-${id}`}>
                        <div className="accordion-body">
                            <p>{content}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Accordian