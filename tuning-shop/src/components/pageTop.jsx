import G80 from '../assets/videos/g80.mp4'

function PageTop() {
    return (
        <div className="page">
            <div className="container">
                <div className="row">
                    <div className="col-md-12 ratio ratio-16x9">
                        <video width="100%" className="video" loop muted autoPlay>
                            <source src={G80} type="video/mp4" />
                            Your Browser does not support this video tag.
                        </video>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PageTop;