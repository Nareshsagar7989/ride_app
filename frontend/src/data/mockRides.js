// mockRides.js — Generates mock ride data with DYNAMIC future dates
// so rides always appear "upcoming" regardless of when the app is run.

const future = (daysFromNow, hour, minute = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + daysFromNow);
    d.setHours(hour, minute, 0, 0);
    return d.toISOString();
};

export const mockRides = [
    {
        id: '1',
        from: 'Mumbai',
        to: 'Pune',
        departureTime: future(2, 7, 30),
        arrivalTime: future(2, 10, 0),
        price: 299,
        seatsAvailable: 3,
        totalSeats: 4,
        driver: {
            id: 'd1',
            name: 'Ravi Kumar',
            avatar: 'https://i.pravatar.cc/150?img=1',
            rating: 4.8,
            totalRides: 120,
            verified: true,
        },
        amenities: { ac: true, music: true, pets: false, luggage: true },
    },
    {
        id: '2',
        from: 'Mumbai',
        to: 'Pune',
        departureTime: future(2, 9, 0),
        arrivalTime: future(2, 11, 30),
        price: 349,
        seatsAvailable: 1,
        totalSeats: 3,
        driver: {
            id: 'd2',
            name: 'Priya Shah',
            avatar: 'https://i.pravatar.cc/150?img=5',
            rating: 4.9,
            totalRides: 230,
            verified: true,
        },
        amenities: { ac: true, music: false, pets: false, luggage: true },
    },
    {
        id: '3',
        from: 'Delhi',
        to: 'Agra',
        departureTime: future(3, 6, 0),
        arrivalTime: future(3, 9, 0),
        price: 399,
        seatsAvailable: 4,
        totalSeats: 4,
        driver: {
            id: 'd3',
            name: 'Arjun Mehta',
            avatar: 'https://i.pravatar.cc/150?img=3',
            rating: 4.6,
            totalRides: 85,
            verified: false,
        },
        amenities: { ac: false, music: true, pets: true, luggage: false },
    },
    {
        id: '4',
        from: 'Bangalore',
        to: 'Chennai',
        departureTime: future(4, 8, 0),
        arrivalTime: future(4, 13, 0),
        price: 499,
        seatsAvailable: 2,
        totalSeats: 3,
        driver: {
            id: 'd4',
            name: 'Sneha Reddy',
            avatar: 'https://i.pravatar.cc/150?img=9',
            rating: 4.7,
            totalRides: 175,
            verified: true,
        },
        amenities: { ac: true, music: true, pets: false, luggage: true },
    },
    {
        id: '5',
        from: 'Hyderabad',
        to: 'Vijayawada',
        departureTime: future(4, 5, 30),
        arrivalTime: future(4, 9, 30),
        price: 349,
        seatsAvailable: 2,
        totalSeats: 4,
        driver: {
            id: 'd5',
            name: 'Kiran Babu',
            avatar: 'https://i.pravatar.cc/150?img=12',
            rating: 4.5,
            totalRides: 60,
            verified: true,
        },
        amenities: { ac: true, music: false, pets: false, luggage: true },
    },
];
