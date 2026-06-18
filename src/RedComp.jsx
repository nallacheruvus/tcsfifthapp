import { useDispatch, useSelector } from "react-redux";
import AComp from "./AComp";
import BComp from "./BComp";
import CComp from "./CComp";


const RedComp = (props) => {
    const counter = useSelector(state => state);
    const dispatch = useDispatch();
    return <>
        <button className="btn btn-primary" onClick={() => dispatch({ type: "Car",val:'Lombargini' })}>Cars</button>
        &nbsp;<button className="btn btn-success" onClick={() => dispatch({ type: "Bike",val:'Cinelli' })}>Bikes</button>
        <div className="jumbotron">
            <h1 className="alert alert-success">
                {counter.vehicle}
            </h1>
        </div>
        <br /><hr /><br />
        <div className="alert alert-warning">
            <h1>Child Area</h1>
            <AComp />
            <br />
            <BComp />
            <br />
            <CComp />
        </div>
    </>
}

export default RedComp;