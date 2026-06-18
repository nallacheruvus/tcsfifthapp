function reducer(state = { vehicle: '' }, action) {
    switch (action.type) {
        case "Car":
            return {
                vehicle:action.val
            }
        case "Bike":
            return {
                vehicle:action.val
            }
        default: 
            return {
                vehicle:''
            }
    }
}

export default reducer;