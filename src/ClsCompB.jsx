import React from "react";

class Header extends React.Component{
    constructor(props) {
        super(props);
        this.state={fav:'red'}
    }

    componentDidMount() {
        setTimeout(() => {
            this.setState({ fav: 'blue' });
        }, 5000);
    }

    getSnapshotBeforeUpdate(prevProps, prevState) {
        console.log(prevState.fav);
        return null;
    }

    componentDidUpdate() {
        console.log(this.state.fav);
    }

    render() {
        return <>
            <h1 style={{backgroundColor:this.state.fav}}>My Own Banner Here With My Own Color</h1>
        </>
    }
}

export default Header;