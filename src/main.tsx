import React from "react";
import ReactDOM from "react-dom/client";
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import Main from "./layout/main/main";
import Catalog from "./pages/catalog/catalog";
import ProductPage from "./pages/product/product";
import BlogPage from "./pages/blog/blog";
import BlogArticlePage from "./pages/blog/blog-article";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Main/>,
        children: [
            {
                index: true,
                element: <Catalog/>
            },
            {
                path: "product/:productId",
                element: <ProductPage/>
            },
            {
                path: "blog",
                element: <BlogPage/>
            },
            {
                path: "blog/:slug",
                element: <BlogArticlePage/>
            }
        ]
    }
]);

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <RouterProvider router={router}/>
);
