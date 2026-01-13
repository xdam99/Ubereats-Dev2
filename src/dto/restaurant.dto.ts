export interface CreateRestaurantInputs {
    name: string,
    ownerName: string,
    foodTypes: [string],
    address: string,
    phone: string,
    email: string,
    password: string
}

export interface loginInputs {
    email: string,
    password: string
}

export interface RestaurantPayload {
    id: string,
    name: string,
    ownerName: string,
    foodTypes: string[],
    email: string
}

export interface EditRestaurantInputs {
    name: string,
    ownerName: string,
    foodTypes: [string],
    address: string,
    phone: string
}