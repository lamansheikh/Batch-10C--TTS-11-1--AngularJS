
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-deals',
   standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './deals.html',
  styleUrl: './deals.css',
})
export class Deals {

searchText : string = ''

deals = [

    {
      id : 1,
      image : "https://www.kfcpakistan.com/images/fccb1390-51f5-11f0-a06d-7b4baa759cfb-13-min_variant_0-2025-06-25185539.png",
      title : "Max Wings Bucket",
      description: "10 Pcs of our Signature Hot & Crispy Wings",
      price: "750"
    },

    {
      id : 2,
      image : "https://www.kfcpakistan.com/images/65428500-ea56-11ef-bf82-75f537a23a2b-Mighty_variant_0-2025-02-13220345.png",
      title : "Mighty Zinger",
      description: "Our signature Zinger but Bigger! Double Zinger fillet with a combination of spicy and plain mayo, lettuce and cheese- sandwiched between a sesame seed bun",
      price: "850"
    },


    {
      id : 3,
      image : "https://www.kfcpakistan.com/images/43a98620-ffaa-11ed-b6b3-6970cc1cd666-chicken-n-chips_variant_0-2023-05-31115706.png",
      title : "Chicken & Chips",
      description: "2 pieces of Hot and Crispy Fried Chicken+ Fries + Dinner roll+ signature Vietnamese Sauce",
      price: "720"
    },



    {
      id : 4,
      image : "https://www.kfcpakistan.com/images/29700d60-f1a2-11ef-9e56-b384176afb2a-Krunchburger_variant_0-2025-02-23045345.png",
      title : "Krunch Burger",
      description: "Krunch fillet, spicy mayo, lettuce, sandwiched between a sesame seed bun",
      price: "350"
    },

    {
      id : 5,
      image : "https://www.kfcpakistan.com/images/87ef3cb0-7be7-11f0-a76e-319aa2038f18-1-2025-08-18035759.png",
      title : "Value Bucket",
      description: "Enjoy 9 pcs of our Signature Crispy Fried Chicken, hand-breaded in-house. Rs. 50 from every bucket goes to the Mitao Bhook Foundation.",
      price: "2200"
    },
    {
      id : 6,
      image : "https://www.kfcpakistan.com/images/ff4103d0-9789-11f0-b6e5-d9c08b0eb28c-FamilyFestival3-2025-09-22075859.png",
      title : "Family Festival 3",
      description: "An ultimate meal for the fam. It includes 4 Zinger burgers + 4 pieces Hot and Crispy Chicken + 2 Dinner rolls + 1.5 Liter drink",
      price: "2750"
    },
    {
      id : 7,
      image : "https://www.kfcpakistan.com/images/97a8fe70-7688-11f0-9442-f17609a5500f-XtremeDuoBoxcopy-2025-08-11075548.png",
      title : "Xtreme Duo Box",
      description: "The irresistible combo of 2 Signature Zingers + 2 pcs Hot & Crispy Chicken + 1 Large fries + 2 Regular drinks",
      price: "1680"
    },
    {
      id : 8,
      image : "https://www.kfcpakistan.com/images/4d334d30-7324-11f0-b22b-41b1303a1fa3-CrispyDuoBoxcopy-2025-08-07002019.png",
      title : "Crispy Duo Box",
      description: "Turn up the fun with 5 pcs Hot & Crispy Chicken + 1 Large fries + 2 Regular drinks",
      price: "1450"
    },



]


get filteredCard(){
if(!this.searchText) return this.deals;
    const txt = this.searchText.toLowerCase()

    return this.deals.filter( abc => 
      (abc.title || '').toLowerCase().includes(txt) ||
      (abc.description || '').toLowerCase().includes(txt)
    )

}


}


