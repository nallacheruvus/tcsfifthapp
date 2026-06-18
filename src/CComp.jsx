import { useDispatch, useSelector } from "react-redux";


const CComp = (props) => {
    const counter = useSelector(state => state);
    const dispatch = useDispatch();
    return <>
        <div className="jumbotron">
            <h1 className="alert alert-danger">
                {counter.vehicle}
            </h1>
        </div>
    </>
}

export default CComp;