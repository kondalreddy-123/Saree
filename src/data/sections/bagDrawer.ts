import { HOUSE_NAME } from "../house";

export interface BagDrawerCopy {
  bagTitle: string;
  wishlistTitle: string;
  closeLabel: string;
  emptyBag: string;
  emptyWishlist: string;
  totalLabel: string;
  moveToBagLabel: string;
  removeLabel: string;
  decreaseQtyLabel: string;
  increaseQtyLabel: string;
  demoNotice: string;
  currencySymbol: string;
}

export const bagDrawerCopy: BagDrawerCopy = {
  bagTitle: `${HOUSE_NAME} Bag`,
  wishlistTitle: `${HOUSE_NAME} Wishlist`,
  closeLabel: "Close drawer",
  emptyBag: `Your ${HOUSE_NAME} bag is empty.`,
  emptyWishlist: `No saved ${HOUSE_NAME} drapes yet.`,
  totalLabel: "Total",
  moveToBagLabel: "Add to bag",
  removeLabel: "Remove",
  decreaseQtyLabel: "Decrease amount",
  increaseQtyLabel: "Increase amount",
  demoNotice: "This is a demo: nothing is saved and nothing can be paid.",
  currencySymbol: "₹",
};
