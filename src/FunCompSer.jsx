import { useEffect, useEffectEvent, useState } from "react";

function FunCompSer() {
    const [data, SetData] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(a => a.json())
            .then(b => SetData(b));
    }, [])

    return (<>
        {
            data.map(n => <>
                <ul className="list-group">
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                        {n.userId}
                        <span className="badge badge-primary badge-pill">{n.id}</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                        {n.title}
                        <span className="badge badge-primary badge-pill">{n.id}</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                        {n.body}
                        <span className="badge badge-primary badge-pill">{n.id}</span>
                    </li>
                </ul>
            </>)
        }
    </>);
}

export default FunCompSer;