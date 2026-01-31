import { gql } from '@apollo/client';

// Auth Mutations
export const LOGIN_MUTATION = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      user {
        id
        email
        name
        role
        country
        phone
      }
    }
  }
`;

export const REGISTER_MUTATION = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      token
      user {
        id
        email
        name
        role
        country
        phone
      }
    }
  }
`;

// User Queries
export const ME_QUERY = gql`
  query Me {
    me {
      id
      email
      name
      role
      country
      phone
      createdAt
    }
  }
`;

// Restaurant Queries
export const RESTAURANTS_QUERY = gql`
  query Restaurants($city: String) {
    restaurants(city: $city) {
      id
      name
      description
      address
      city
      state
      country
      pincode
      phone
      imageUrl
      rating
      isActive
    }
  }
`;

export const RESTAURANT_QUERY = gql`
  query Restaurant($id: String!) {
    restaurant(id: $id) {
      id
      name
      description
      address
      city
      state
      country
      pincode
      phone
      imageUrl
      rating
      isActive
      menuItems {
        id
        name
        description
        price
        category
        imageUrl
        isVegetarian
        isAvailable
      }
    }
  }
`;

// Menu Items Queries
export const MENU_ITEMS_QUERY = gql`
  query MenuItems($restaurantId: String, $category: String) {
    menuItems(restaurantId: $restaurantId, category: $category) {
      id
      name
      description
      price
      category
      imageUrl
      isVegetarian
      isAvailable
      restaurantId
    }
  }
`;

// Order Queries & Mutations
export const ORDERS_QUERY = gql`
  query Orders {
    orders {
      id
      orderNumber
      userId
      restaurantId
      status
      totalAmount
      deliveryAddress
      notes
      createdAt
      restaurant {
        id
        name
        imageUrl
      }
      orderItems {
        id
        quantity
        price
        menuItem {
          id
          name
          imageUrl
        }
      }
    }
  }
`;

export const ORDER_QUERY = gql`
  query Order($id: String!) {
    order(id: $id) {
      id
      orderNumber
      userId
      restaurantId
      status
      totalAmount
      deliveryAddress
      notes
      createdAt
      restaurant {
        id
        name
        address
        phone
      }
      orderItems {
        id
        quantity
        price
        menuItem {
          id
          name
          description
          imageUrl
        }
      }
    }
  }
`;

export const CREATE_ORDER_MUTATION = gql`
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(input: $input) {
      id
      orderNumber
      status
      totalAmount
      createdAt
    }
  }
`;

export const CANCEL_ORDER_MUTATION = gql`
  mutation CancelOrder($input: CancelOrderInput!) {
    cancelOrder(input: $input) {
      id
      orderNumber
      status
    }
  }
`;

// Payment Methods Queries & Mutations
export const PAYMENT_METHODS_QUERY = gql`
  query PaymentMethods {
    paymentMethods {
      id
      type
      cardNumber
      cardHolder
      expiryMonth
      expiryYear
      upiId
      isDefault
      createdAt
    }
  }
`;

export const CREATE_PAYMENT_METHOD_MUTATION = gql`
  mutation CreatePaymentMethod($input: CreatePaymentMethodInput!) {
    createPaymentMethod(input: $input) {
      id
      type
      cardNumber
      cardHolder
      isDefault
    }
  }
`;

export const UPDATE_PAYMENT_METHOD_MUTATION = gql`
  mutation UpdatePaymentMethod($id: String!, $input: UpdatePaymentMethodInput!) {
    updatePaymentMethod(id: $id, input: $input) {
      id
      type
      cardNumber
      cardHolder
      isDefault
    }
  }
`;

export const DELETE_PAYMENT_METHOD_MUTATION = gql`
  mutation DeletePaymentMethod($id: String!) {
    deletePaymentMethod(id: $id) {
      id
    }
  }
`;
