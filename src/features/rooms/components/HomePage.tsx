import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Calendar,
  Minus,
  Plus,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "./PropertyCard";
import { roomsApi } from "../api/roomsApi";
import { adsApi } from "@/features/ads/api/adsApi";
import { useFavorites } from "@/hooks/useFavorites";
import type { Ad } from "@/types";

import FamilyImg from "@/assets/happy-family-bg.png";

export default function HomePage() {
  const navigate = useNavigate();
  const [checkIn] = useState("14 Dec");
  const [checkOut] = useState("22 Dec");
  const [capacity, setCapacity] = useState(2);
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Favorites functionality
  const { toggleFavorite, isFavorite } = useFavorites();

  // Fetch available rooms for popular section (need 5 for featured layout)
  const { data: availableRoomsData, isLoading: availableRoomsLoading } =
    useQuery({
      queryKey: ["rooms", "available", "popular"],
      queryFn: () => roomsApi.getAvailableRooms({ page: 1, size: 5 }),
    });

  // Fetch rooms for houses section
  const { data: housesData, isLoading: housesLoading } = useQuery({
    queryKey: ["rooms", "houses"],
    queryFn: () => roomsApi.getAvailableRooms({ page: 1, size: 4 }),
  });

  // Fetch rooms for hotels section
  const { data: hotelsData, isLoading: hotelsLoading } = useQuery({
    queryKey: ["rooms", "hotels"],
    queryFn: () => roomsApi.getAvailableRooms({ page: 2, size: 4 }),
  });

  // Fetch ads data
  const { data: adsData, isLoading: adsLoading } = useQuery({
    queryKey: ["ads"],
    queryFn: () => adsApi.getAllAds(),
  });

  const popularRooms = availableRoomsData?.data?.rooms || [];
  const housesRooms = housesData?.data?.rooms || [];
  const hotelsRooms = hotelsData?.data?.rooms || [];
  const ads = adsData?.data?.ads || [];

  // Filter and prepare data with safety checks
  const displayPopularRooms = popularRooms
    .slice(0, 5)
    .filter((room) => room && room._id);
  const displayHousesRooms = housesRooms
    .slice(0, 4)
    .filter((room) => room && room._id);
  const displayHotelsRooms = hotelsRooms
    .slice(0, 4)
    .filter((room) => room && room._id);
  const displayAds = ads
    .slice(0, 4)
    .filter((ad) => ad && ad.room && ad.room._id);

  const handleSearch = () => {
    navigate(`/rooms?capacity=${capacity}`);
  };

  const decreaseCapacity = () => {
    if (capacity > 1) setCapacity(capacity - 1);
  };

  const increaseCapacity = () => {
    if (capacity < 10) setCapacity(capacity + 1);
  };

  return (
    <div className="bg-white">
      {/* Hero Section - Responsive Split Layout */}
      <section className="min-h-[80vh] lg:h-[calc(100vh-80px)] flex items-center px-4 sm:px-6 lg:px-20 py-8 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-8 lg:gap-8">
          {/* Left Content */}
          <div className="flex-1 max-w-md text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-2xl sm:text-3xl lg:text-[42px] font-semibold text-[#152C5B] leading-[1.2] mb-4">
              Forget Busy Work,
              <br />
              Start Next Vacation
            </h1>
            <p className="text-[#B0B0B0] text-sm sm:text-base mb-6 lg:mb-8 leading-relaxed max-w-sm mx-auto lg:mx-0">
              We provide what you need to enjoy your holiday with family. Time
              to make another memorable moments.
            </p>

            {/* Booking Widget */}
            <div className="max-w-[280px] mx-auto lg:mx-0">
              <h3 className="text-[#152C5B] font-medium text-base mb-3">
                Start Booking
              </h3>

              <div className="space-y-3">
                {/* Pick a Date */}
                <div>
                  <label className="text-[#B0B0B0] text-sm mb-1.5 block">
                    Pick a Date
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setShowDatePicker(!showDatePicker)}
                      className="w-12 h-12 rounded-md bg-[#F5F6F8] flex items-center justify-center hover:bg-[#E8E9EB] transition-colors"
                    >
                      <Calendar className="h-5 w-5 text-[#3252DF]" />
                    </button>
                    <div className="flex items-center text-sm">
                      <span className="text-[#152C5B] font-medium">
                        {checkIn}
                      </span>
                      <span className="text-[#B0B0B0] mx-2">—</span>
                      <span className="text-[#B0B0B0]">{checkOut}</span>
                    </div>
                  </div>
                </div>

                {/* Capacity */}
                <div>
                  <label className="text-[#B0B0B0] text-sm mb-1.5 block">
                    Capacity
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={decreaseCapacity}
                      className="w-12 h-12 rounded-md bg-[#FFECEE] flex items-center justify-center hover:bg-[#FFD9DD] transition-colors"
                    >
                      <Minus className="h-4 w-4 text-[#E74C3C]" />
                    </button>
                    <span className="text-[#152C5B] font-medium text-sm min-w-[80px]">
                      {capacity} person{capacity > 1 ? "s" : ""}
                    </span>
                    <button
                      onClick={increaseCapacity}
                      className="w-12 h-12 rounded-md bg-[#FFECEE] flex items-center justify-center hover:bg-[#FFD9DD] transition-colors"
                    >
                      <Plus className="h-4 w-4 text-[#E74C3C]" />
                    </button>
                  </div>
                </div>

                {/* Explore Button */}
                <Button
                  onClick={handleSearch}
                  className="w-full h-11 bg-[#3252DF] hover:bg-[#2844C7] text-white rounded-md font-medium text-sm mt-4 shadow-lg shadow-[#3252DF]/30"
                >
                  Explore
                </Button>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 relative max-w-sm lg:max-w-xl order-1 lg:order-2">
            <div className="relative px-4 lg:px-0">
              {/* Main Image */}
              <div className="rounded-[30px] lg:rounded-[60px] rounded-tl-none overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop"
                  alt="Beautiful vacation home"
                  className="w-full h-[280px] sm:h-[320px] lg:h-[380px] object-cover"
                />
              </div>

              {/* Decorative Labels - Hidden on mobile */}
              <div className="hidden sm:block absolute top-8 -left-4 bg-white rounded-full px-4 py-1.5 shadow-lg">
                <span className="text-[#152C5B] font-medium text-xs">
                  🏠 just chill
                </span>
              </div>
              <div className="hidden sm:block absolute bottom-16 -right-2 bg-white rounded-full px-4 py-1.5 shadow-lg">
                <span className="text-[#152C5B] font-medium text-xs">
                  👨‍👩‍👧‍👦 with family
                </span>
              </div>

              {/* Decorative dots pattern - Hidden on mobile */}
              <div className="hidden lg:block absolute -bottom-4 -left-4 w-20 h-20">
                <svg viewBox="0 0 100 100">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <circle
                      key={i}
                      cx={(i % 5) * 20 + 10}
                      cy={Math.floor(i / 5) * 20 + 10}
                      r="3"
                      fill="#CBD5E1"
                    />
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Most Popular Ads Section */}
      <section className="py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 text-center lg:text-left">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#152C5B] mb-1">
              Most popular ads
            </h2>
            <p className="text-[#B0B0B0] text-sm">
              Something that you will love
            </p>
          </div>

          {availableRoomsLoading ? (
            <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
              <div className="w-full lg:w-[361px] h-[300px] lg:h-[460px] bg-gray-100 animate-pulse rounded-2xl lg:flex-shrink-0" />
              <div className="flex-1 grid grid-cols-2 gap-3 lg:gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-[140px] lg:h-[217px] bg-gray-100 animate-pulse rounded-2xl"
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
              {/* Featured Large Card - Left Side (2 rows height) */}
              {displayPopularRooms[0] && (
                <div className="w-full lg:w-[361px] lg:flex-shrink-0">
                  <PropertyCard
                    room={displayPopularRooms[0]}
                    variant="featured"
                    size="large"
                    onFavoriteToggle={toggleFavorite}
                    isFavorite={isFavorite(displayPopularRooms[0]._id)}
                  />
                </div>
              )}

              {/* 4 Smaller Cards - Right Side (2x2 grid) */}
              <div className="flex-1 grid grid-cols-2 gap-3 lg:gap-6">
                {displayPopularRooms.slice(1, 5).map((room) => (
                  <PropertyCard
                    key={room._id}
                    room={room}
                    variant="popular"
                    size="small"
                    onFavoriteToggle={toggleFavorite}
                    isFavorite={isFavorite(room._id)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Houses with Beauty Backyard Section */}
      <section className="py-8 sm:py-12 lg:py-20 px-4 sm:px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 lg:mb-8 text-center lg:text-left">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#152C5B] mb-2">
              Houses with beauty backyard
            </h2>
            <p className="text-[#B0B0B0]">Relax and enjoy nature</p>
          </div>

          {housesLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-[200px] sm:h-[220px] bg-gray-100 animate-pulse rounded-2xl"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {displayHousesRooms.slice(0, 3).map((room, index) => (
                <PropertyCard
                  key={room._id}
                  room={room}
                  variant="default"
                  showPopularBadge={index === 0}
                  onFavoriteToggle={toggleFavorite}
                  isFavorite={isFavorite(room._id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Hotels with Large Living Room Section */}
      <section className="py-8 sm:py-12 lg:py-20 px-4 sm:px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 lg:mb-8 text-center lg:text-left">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#152C5B] mb-2">
              Hotels with large living room
            </h2>
            <p className="text-[#B0B0B0]">Spacious and comfortable</p>
          </div>

          {hotelsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-[200px] sm:h-[220px] bg-gray-100 animate-pulse rounded-2xl"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {displayHotelsRooms.slice(0, 3).map((room) => (
                <PropertyCard
                  key={room._id}
                  room={room}
                  variant="default"
                  onFavoriteToggle={toggleFavorite}
                  isFavorite={isFavorite(room._id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Ads Section */}
      <section className="py-8 sm:py-12 lg:py-20 px-4 sm:px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 lg:mb-8 text-center lg:text-left">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#152C5B] mb-2">
              Ads
            </h2>
            <p className="text-[#B0B0B0]">Special offers just for you</p>
          </div>

          {adsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-[200px] sm:h-[220px] bg-gray-100 animate-pulse rounded-2xl"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {displayAds.slice(0, 3).map((ad: Ad) => (
                <PropertyCard
                  key={ad._id}
                  room={ad.room}
                  variant="ads"
                  discount={ad.discount || 20}
                  onFavoriteToggle={toggleFavorite}
                  isFavorite={isFavorite(ad.room?._id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Happy Family Testimonials Section */}
      <section className="py-8 sm:py-12 lg:py-20 px-4 sm:px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-20">
            {/* Left - Image with decorative frame */}
            <div className="flex-shrink-0 relative lg:pl-8 lg:pt-8 order-2 lg:order-1">
              {/* Decorative frame - background element - Hidden on mobile */}
              <div className="hidden lg:block absolute top-0 left-0 w-[300px] xl:w-[400px] h-[400px] xl:h-[500px] bg-[#F5F5F5] rounded-2xl" />

              {/* Main image */}
              <div className="relative w-[280px] sm:w-[320px] lg:w-[300px] xl:w-[400px] h-[350px] sm:h-[400px] lg:h-[400px] xl:h-[500px] rounded-2xl overflow-hidden mx-auto lg:mx-0">
                <img
                  src={FamilyImg}
                  alt="Happy family"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Small circular avatar at bottom - Hidden on mobile */}
              <div className="hidden lg:block absolute -bottom-6 right-8 xl:right-12 w-[80px] xl:w-[100px] h-[80px] xl:h-[100px] rounded-full overflow-hidden border-4 border-white shadow-lg">
                <img
                  src={FamilyImg}
                  alt="Family preview"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Right - Content */}
            <div className="flex-1 text-center lg:text-left order-1 lg:order-2">
              <h2 className="text-xl sm:text-2xl font-semibold text-[#152C5B] mb-4">
                Happy Family
              </h2>

              {/* Stars */}
              <div className="flex gap-0.5 mb-6 justify-center lg:justify-start">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="h-5 w-5 fill-[#FFD700] text-[#FFD700]"
                  />
                ))}
              </div>

              {/* Testimonial text */}
              <p className="text-[#152C5B] text-base sm:text-lg leading-relaxed mb-4 max-w-sm mx-auto lg:mx-0">
                What a great trip with my family and I should try again next
                time soon ...
              </p>

              {/* Author */}
              <p className="text-[#B0B0B0] text-base mb-6 lg:mb-8">
                Angga, Product Designer
              </p>

              {/* Navigation arrows */}
              <div className="flex gap-4 justify-center lg:justify-start">
                <button className="w-11 h-11 rounded-full border border-[#152C5B] flex items-center justify-center hover:bg-[#152C5B] hover:text-white transition-colors text-[#152C5B]">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button className="w-11 h-11 rounded-full border border-[#152C5B] flex items-center justify-center hover:bg-[#152C5B] hover:text-white transition-colors text-[#152C5B]">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-8 sm:py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-4 max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-8 lg:mb-12">
            {/* Logo and Tagline */}
            <div className="sm:col-span-2 lg:col-span-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start space-x-2 mb-4">
                <span className="text-2xl lg:text-3xl font-bold">
                  <span className="text-[#4461F2]">Stay</span>
                  <span className="text-white">cation</span>
                </span>
              </div>
              <p className="text-[#B0B0B0] text-base lg:text-lg">
                Homes as unique as you
              </p>
            </div>

            {/* For Beginners */}
            <div className="text-center sm:text-left">
              <h3 className="text-lg font-semibold mb-4">For Beginners</h3>
              <ul className="space-y-2 lg:space-y-3 text-[#B0B0B0]">
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors text-sm lg:text-base"
                  >
                    New account
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors text-sm lg:text-base"
                  >
                    Start booking a room
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors text-sm lg:text-base"
                  >
                    Use payments
                  </a>
                </li>
              </ul>
            </div>

            {/* Explore Us */}
            <div className="text-center sm:text-left">
              <h3 className="text-lg font-semibold mb-4">Explore Us</h3>
              <ul className="space-y-2 lg:space-y-3 text-[#B0B0B0]">
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors text-sm lg:text-base"
                  >
                    Our career
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors text-sm lg:text-base"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors text-sm lg:text-base"
                  >
                    Terms & Conditions
                  </a>
                </li>
              </ul>
            </div>

            {/* Connect Us */}
            <div className="text-center sm:text-left">
              <h3 className="text-lg font-semibold mb-4">Connect Us</h3>
              <ul className="space-y-2 lg:space-y-3 text-[#B0B0B0]">
                <li>
                  <a
                    href="mailto:support@staycation.id"
                    className="hover:text-white transition-colors text-sm lg:text-base"
                  >
                    support@staycation.id
                  </a>
                </li>
                <li>
                  <a
                    href="tel:021-2208-1996"
                    className="hover:text-white transition-colors text-sm lg:text-base"
                  >
                    021 - 2208 - 1996
                  </a>
                </li>
                <li className="hover:text-white transition-colors text-sm lg:text-base">
                  Staycation, Kemang, Jakarta
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-6 lg:pt-8 text-center">
            <p className="text-[#B0B0B0] text-sm lg:text-base">
              Copyright 2019 • All rights reserved • Staycation
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
