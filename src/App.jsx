import React from "react"
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Home, Error, HomeLayout, About, Products, Contact, Blog, SingleProduct, PaymentSuccess } from './components/index.js'
import AdminProductForm, { adminProductFormAction } from "./components/AdminProductForm.jsx"
import { ProductLoader } from "./components/Products.jsx"
import { SingleProductLoader } from "./components/SingleProduct.jsx"
import CartPage from "./components/CartPage.jsx"
import CheckoutForm, { CheckoutAction } from './components/CheckoutForm.jsx'
import TermsAndConditions from "./components/TermsAndConditions.jsx"


const router = createBrowserRouter([
  {
    path: '/',
    element: <HomeLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: '/about',
        element: <About />
      },
      {
        path: '/products',
        element: <Products />,
        loader: ProductLoader
      },
      {
        path: '/singleProduct/:id',
        element: <SingleProduct />,
        loader: SingleProductLoader
      },
      {
        path: '/cart',
        element: <CartPage />,
      },
      {
        path: '/create-order',
        element: <CheckoutForm />,
        action: CheckoutAction
      },

      {
        path: '/paymentsuccess',
        element: <PaymentSuccess />
      },
      {
        path: '/contact',
        element: <Contact />
      },
      {
        path: '/blog',
        element: <Blog />
      },
      {
        path: '/admin',
        element: <AdminProductForm />,
        action: adminProductFormAction
      },
      {
        path: '/terms&condition',
        element: <TermsAndConditions />,
      },

    ]
  }
])

function App() {

  return <RouterProvider router={router}></RouterProvider>

}

export default App