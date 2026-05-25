import ShopCart from '../assets/images/shopcart.svg'

function PartsTitle() {
    return <>
        <div className="parts-title">
            <div className="container">
                <div className="row">
                    <div className="col-md-11">
                        <h1>Performance Parts</h1>
                    </div>
                    <div className="col-md-1">
                        <img src={ShopCart} />
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-12">
                        <p>Premium aftermarket components for serious enthusiasts</p>
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default PartsTitle;