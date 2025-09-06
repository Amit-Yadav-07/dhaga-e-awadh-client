import React from "react";
import { Form, useNavigation } from "react-router-dom";
import axios from "axios";
import { customFetch } from "../utils/CustomFetch";

// routes/adminProductForm.action.js
export async function adminProductFormAction({ request }) {
    const formData = await request.formData();

    const product = {};
    const images = [];

    for (let [key, value] of formData.entries()) {
        if (key === "sizes") {
            // Handle checkboxes - collect all sizes in array
            if (!product.sizes) product.sizes = [];
            product.sizes.push(value);
        } else if (key === "images") {
            images.push(value); // push all images to separate array
        } else {
            product[key] = value; // directly assign other fields
        }
    }

    // ✅ Send this to backend
    const dataToSend = new FormData();

    Object.entries(product).forEach(([key, val]) => {
        if (Array.isArray(val)) {
            val.forEach((v) => dataToSend.append(key, v));
        } else {
            dataToSend.append(key, val);
        }
    });

    images.forEach((img) => dataToSend.append("images", img));

    console.log(product);
    console.log(dataToSend);

    try {
        const res = await customFetch.post('/products', product)

        console.log(res);

        return { success: true, message: "Product uploaded!" };
    } catch (err) {
        console.error("Error uploading product:", err);
        return { error: true, message: "Upload failed." };
    }
}

export default function AdminProductForm() {
    const navigation = useNavigation();
    const isSubmitting = navigation.state === "submitting";

    return (
        <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow-xl rounded-xl">
            <h2 className="text-2xl font-bold mb-6 text-center">📦 Add New Product</h2>
            <Form method="post" encType="multipart/form-data" className="space-y-5">
                <div>
                    <label className="block mb-1 font-semibold">Title</label>
                    <input name="title" type="text" required className="w-full border px-3 py-2 rounded-md" />
                </div>

                <div>
                    <label className="block mb-1 font-semibold">Description</label>
                    <textarea name="description" className="w-full border px-3 py-2 rounded-md resize-none" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block mb-1 font-semibold">Price (₹)</label>
                        <input name="price" type="number" required className="w-full border px-3 py-2 rounded-md" />
                    </div>
                    <div>
                        <label className="block mb-1 font-semibold">Category</label>
                        <input name="category" className="w-full border px-3 py-2 rounded-md" />
                    </div>
                </div>

                <div>
                    <label className="block mb-1 font-semibold">Colors</label>
                    <input name="colors" className="w-full border px-3 py-2 rounded-md" />
                </div>

                <div>
                    <label className="block mb-2 font-semibold">Available Sizes</label>
                    <div className="flex gap-4">
                        {["S", "M", "L", "XL"].map((size) => (
                            <label key={size} className="flex items-center space-x-1">
                                <input type="checkbox" name="sizes" value={size} className="accent-blue-500" />
                                <span>{size}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* <div>
                    <label className="block mb-2 font-semibold">Product Images</label>
                    <input type="file" name="images" multiple accept="image/*" className="w-full" />
                </div> */}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition"
                >
                    {isSubmitting ? "Uploading..." : "Upload Product"}
                </button>
            </Form>
        </div>
    );
}
