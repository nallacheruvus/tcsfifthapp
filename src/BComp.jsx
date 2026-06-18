import { useDispatch, useSelector } from "react-redux";


const BComp = (props) => {
    const counter = useSelector(state => state);
    const dispatch = useDispatch();
    return <>
        <div className="jumbotron">
            <h1 className="alert alert-info">
                {counter.vehicle}
            </h1>
        </div>
    </>
}

export default BComp;