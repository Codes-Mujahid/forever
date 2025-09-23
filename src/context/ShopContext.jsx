import { createContext } from "react";
import { products } from "../assets/assets";

// Create the context
export const ShopContext = createContext();

// Provider component
export const ShopContextProvider = (props) => {
    const currency = '$';
    const delivery_fee = 10;

    const value = {
        products,
        currency,
        delivery_fee
    };

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    );
};



//শুধু তখনই যখন ডেটা অনেক কম্পোনেন্টে শেয়ার করতে হয়