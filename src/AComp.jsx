import { useDispatch, useSelector } from "react-redux";


const AComp = (props) => {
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

export default AComp;