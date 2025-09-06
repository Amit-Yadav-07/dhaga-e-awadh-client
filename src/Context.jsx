import React, { createContext, useContext, useState, useEffect } from "react";
import { customFetch } from '../src/utils/CustomFetch.js'
import { toast } from "react-toastify";
// navigate
import axios from "axios";
const AppContext = createContext();


export const AppProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const [orderId, setOrderId] = useState(null); // 🟢 Store orderId here

    const addToCart = async (product) => {
        // setLoading(true);
        const res = await axios.post("http://localhost:5000/api/cart/add", product, { withCredentials: true, credentials: "include" });
        // console.log(product.selectedSize);

        // console.log(res?.data?.message);
        setCart(res.data.cart);
        toast.success(res?.data?.message)

    };

    const fetchCart = async () => {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/api/cart", { withCredentials: true, credentials: "include" });
        // console.log(res.data.success);
        setCart(res?.data?.cart || []);

        // console.log(res);
        setLoading(false);
    };


    const removeFromCart = async (productId) => {
        // console.log(productId);
        try {
            const res = await axios.patch(`http://localhost:5000/api/cart/remove/${productId}`, {}, { withCredentials: true })
            // console.log(res);
            console.log("Updated Cart from server:", res.data.cart);
            setCart(res?.data?.cart)
            // toast.success(res?.data?.message)
        } catch (error) {
            console.log(error);
            toast.error(res?.data?.message)
        }
    }

    const increaseQuantity = async (productId) => {
        try {
            const res = await axios.patch(
                `http://localhost:5000/api/cart/increase/${productId}`,
                {}, // empty body because data is in URL param
                { withCredentials: true }
            );
            // console.log(res.data);
            setCart(res.data.cart.items);
            toast.success(res?.data?.message)
        } catch (error) {
            console.error(error);
            toast.error(res?.data?.message)
        }
    };


    const decreaseQuantity = async (productId) => {

        try {
            const res = await axios.patch(`http://localhost:5000/api/cart/decrease/${productId}`, {}, { withCredentials: true })
            // console.log(res);
            setCart(res.data.cart.items);
            toast.success(res?.data?.message)
        } catch (error) {
            console.log(error);
            toast.error(res?.data?.message)
        }
    }

    const clearCart = async () => {
        try {
            const res = await axios.post('http://localhost:5000/api/cart/clear');
            // console.log(res);
            setCart([]);


            toast.success(res?.data?.message)

        } catch (error) {
            console.log(error);
            toast.error(res?.data?.message)
        }
    }



    //------------------ payment function start--------------------------
    const checkOutHandler = async (amount, orderId) => {
        // console.log(orderId);

        const { data: { key } } = await axios.get('http://localhost:5000/api/payment/getkey');

        const { data: { order } } = await axios.post('http://localhost:5000/api/payment/checkout', {
            amount, orderId
        });

        // console.log(order, key);

        const options = {
            key: key,
            amount: order.amount,
            currency: "INR",
            "name": "Amit Yadav",
            description: "Oxford Electronics",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYP-KKtRJXm9qK7k2_PA1utxbxWdpzGIdulQ&s",
            order_id: order.id,
            callback_url: `http://localhost:5000/api/payment/payment-verification?orderId=${orderId}`,

            prefill: {
                name: "john doe",
                email: "john@example.com",
                contact: "9000090000"
            },

            theme: {
                "color": "#3399cc"
            }
        };

        const razor = new window.Razorpay(options);
        // console.log(razor);

        razor.open();


    }
    //------------------ payment function end--------------------------


    useEffect(() => {
        fetchCart();
    }, []);

    // console.log(cart);

    return (
        <AppContext.Provider value={{ addToCart, cart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart, loading, checkOutHandler, setOrderId, setCart }}>
            {children}
        </AppContext.Provider>
    )
}



export let useGlobalContext = () => useContext(AppContext)
