export interface MenuDetailModel {
    menuId: number;
    name: string;
    description: string | null;
    categoryId: number;
    price: number;
    //imageUrl: string | null; // To be replaced with the document model for images in the future
}