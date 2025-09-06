// cartReducer.js
export const cartReducer = (state, action) => {
    // console.log(action);
    switch (action.type) {
        case "ADD_ITEM":
            const existing = state.find(
                (item) => item.productId === action.payload.productId
            );

            if (existing) {
                return state.map((item) =>
                    item.productId === action.payload.productId
                        ? { ...item, quantity: item.quantity + action.payload.quantity }
                        : item
                );
            } else {
                console.log(action.payload);
                return [...state, action.payload];
            }

        case "REMOVE_ITEM":
            return state.filter((item) => item.productId !== action.payload);

        // case "SET_CART":
        //     return action.payload;

        // case "CLEAR_CART":
        //     return [];

        default:
            return state;
    }
};
