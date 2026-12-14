import { useState } from "react";

function DonationPage(){
    const [foodTitle, setFoodTitle] = useState("");
    const [category, setCategory] = useState("");
    const [quantity, setQuantity] = useState("");
    const [expiryTime, setExpiryTime] = useState("");
    const [description, setDescription] = useState("");
    const [pickupLocation, setPickupLocation] = useState("");
    const [collectionTime, setCollectionTime] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [image, setImage] = useState(null);

    return(
        <div>
            <h1>FoodShare</h1>
            <h2>Post a Donation</h2>
            <p>Share surplus food with those in need.</p>

            <form>
                <label htmlFor="foodTitle">Food title*</label>
                <input type="text" name="foodTitle" id="foodTitle" placeholder="e.g. Fresh Bread" required />

                <label htmlFor="category">Category*</label>
                <select name="category" id="category" required>
                    <option value="">Select a category</option>
                    <option value="fruits">Fruits</option>
                    <option value="vegetables">Vegetables</option>
                    <option value="bakery">Bakery</option>
                    <option value="dairy">Dairy</option>
                </select>

                <label htmlFor="quantity">Quantity*</label>
                <input type="number" name="quantity" id="quantity" placeholder="e.g. 5" min="1" required />

                <label htmlFor="expiryTime">Expiry Time*</label>
                <input type="datetime-local" name="expiryTime" id="expiryTime" required />

                <label htmlFor="description">Description</label>
                <textarea name="description" id="description" placeholder="What is it, allergens, how it was kept?" rows ="4"></textarea>

                <label htmlFor="pickupLocation">Pickup Location*</label>
                <input type="text" name="pickupLocation" id="pickupLocation" placeholder="address or area" required />

                <label htmlFor="collectionTime">Collection time*</label>
                <input type="datetime-local" name="collectionTime" id="collectionTime" required />

                <label htmlFor="contactNumber">Contact Number*</label>
                <input type="tel" name="contactNumber" id="contactNumber" placeholder="e.g. +237 6xxxxxxxx" required />

                <label htmlFor="image">Image</label>
                <input type="file" name="image" id="image" accept="image/*" />

                <button type="submit">Publish Donation</button>

            </form>


        </div>
    );
}

export default DonationPage;