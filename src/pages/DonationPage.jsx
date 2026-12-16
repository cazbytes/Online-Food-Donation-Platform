import { useState } from "react";
import "../styles/DonationPage.css";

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

    function handleSubmit(event) {
        event.preventDefault();

        if(Number(quantity) <= 0){
            alert("Quantity must be greater than zero!");
            return;
        }

        if (new Date(expiryTime) <= new Date()) {
            alert("Expiry time must be in the future!");
            return;
        }

        if (new Date(collectionTime) >= new Date(expiryTime)) {
            alert("Collection time must be before the expiry time!");
            return;
        }

        if (new Date(collectionTime) <= new Date()) {
            alert("Collection time must be in the future!");
            return;
        }

        const donationData = {
            foodTitle,
            category,
            quantity,
            expiryTime,
            description,
            pickupLocation,
            collectionTime,
            contactNumber,
            image
        };

        console.log("Donation submitted", donationData);

        alert("Donation submitted successfully!");
    }

    const imageURL = image ? URL.createObjectURL(image) : null;
    
    return(
        <div className = "donation-page">
            <header className="donation-header"> 
                <div className="header-content">
                    <h1>FoodShare</h1>
                <a href="/">Back to Dasboard</a>
                </div>        
            </header>

            <main className="donation-main">
                    <div className ="donation-heading">
                        <h2>Post a Donation</h2>
                        <p>Share surplus food with those in need.</p>
                    </div>

                    <form className="donation-form" onSubmit={handleSubmit}>
                    <label htmlFor="foodTitle">Food title*</label>
                    <input type="text" name="foodTitle" id="foodTitle" value={foodTitle} onChange={(event)=> setFoodTitle(event.target.value)} placeholder="e.g. Fresh Bread" required />

                    <label htmlFor="category">Category*</label>
                    <select name="category" id="category" value={category} onChange={(event)=> setCategory(event.target.value)} required>
                        <option value="">Select a category</option>
                        <option value="fruits">Fruits</option>
                        <option value="vegetables">Vegetables</option>
                        <option value="bakery">Bakery</option>
                        <option value="dairy">Dairy</option>
                    </select>

                    <label htmlFor="quantity">Quantity*</label>
                    <input type="number" name="quantity" id="quantity" value={quantity} onChange={(event)=> setQuantity(event.target.value)} placeholder="e.g. 5" min="1" required />

                    <label htmlFor="expiryTime">Expiry Time*</label>
                    <input type="datetime-local" name="expiryTime" id="expiryTime" value={expiryTime} onChange={(event)=> setExpiryTime(event.target.value)} required />

                    <label htmlFor="description">Description</label>
                    <textarea name="description" id="description" value={description} onChange={(event)=> setDescription(event.target.value)} placeholder="What is it, allergens, how it was kept?" rows ="4"></textarea>

                    <label htmlFor="pickupLocation">Pickup Location*</label>
                    <input type="text" name="pickupLocation" id="pickupLocation" value={pickupLocation} onChange={(event)=> setPickupLocation(event.target.value)} placeholder="address or area" required />

                    <label htmlFor="collectionTime">Collection time*</label>
                    <input type="datetime-local" name="collectionTime" id="collectionTime" value={collectionTime} onChange={(event)=> setCollectionTime(event.target.value)} required />

                    <label htmlFor="contactNumber">Contact Number*</label>
                    <input type="tel" name="contactNumber" id="contactNumber" value={contactNumber} onChange={(event)=> setContactNumber(event.target.value)} placeholder="e.g. +237 6xxxxxxxx" required />

                    <label htmlFor="image">Image</label>
                    <input type="file" name="image" id="image" onChange={(event)=> setImage(event.target.files[0] || null )} accept="image/*" />
                    {imageURL && (<img src={imageURL} alt="Preview" width="200"/>)}

                    <button type="submit">Publish Donation</button>

                </form>
            </main>


        </div>
    );
}

export default DonationPage;