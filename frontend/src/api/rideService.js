import api from './axiosInstance';

export const rideService = {
    // Search rides by from, to, date, seats
    searchRides: (params) => api.get('/rides/search', { params }),
    // params = { from, to, date, seats }
    // Example: rideService.searchRides({ from: 'Mumbai', to: 'Pune', date: '2026-03-05', seats: 2 })

    // Get single ride details by ID
    getRideById: (id) => api.get(`/rides/${id}`),

    // Create a new ride (driver offers a ride)
    createRide: (data) => api.post('/rides', data),
    // data = { from, to, departureTime, price, seatsAvailable, amenities }

    // Book a seat on a ride (passenger)
    bookRide: (id, seats) => api.post(`/rides/${id}/book`, { seats }),

    // Cancel a booking
    cancelBooking: (id) => api.delete(`/rides/${id}/book`),

    // Get all rides for the logged-in user (both as driver & passenger)
    getMyRides: () => api.get('/rides/my-rides'),

    // Get popular routes for homepage
    getPopularRoutes: () => api.get('/rides/popular-routes'),
};
