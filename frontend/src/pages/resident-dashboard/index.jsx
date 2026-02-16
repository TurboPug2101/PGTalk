import React, { useState, useMemo } from 'react';
import AuthenticatedHeader from '../../components/ui/AuthenticatedHeader';
import EventCard from '../../components/ui/EventCard';
import WelcomeBanner from './components/WelcomeBanner';
import EventFilters from './components/EventFilters';
import QuickStats from './components/QuickStats';
import RecommendedEvents from './components/RecommendedEvents';
import PastEvents from './components/PastEvents';
import EmptyState from './components/EmptyState';
import Icon from '../../components/AppIcon';

const ResidentDashboard = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSort, setSelectedSort] = useState('date');
  const [rsvpedEvents, setRsvpedEvents] = useState(new Set([1, 3]));

  const mockUserData = {
    name: "Priya Sharma",
    pgName: "Stanza Living - Koramangala",
    stats: {
      rsvped: 8,
      attended: 12,
      connections: 34,
      hours: 48
    }
  };

  const mockEvents = [
  {
    id: 1,
    title: "Building Scalable Microservices with Node.js",
    description: "Learn industry best practices for designing and implementing microservices architecture. This hands-on session covers service discovery, API gateways, and containerization strategies used by top tech companies.",
    category: "Networking",
    date: "2026-02-01",
    time: "6:00 PM - 8:00 PM",
    location: "Common Area, Ground Floor",
    speakerName: "Rahul Verma",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1f3f78660-1763295972306.png",
    speakerImageAlt: "Professional headshot of Indian male software architect with short black hair wearing navy blue blazer and white shirt",
    attendeeCount: 18,
    maxAttendees: 25,
    isRsvped: true,
    categoryType: "tech"
  },
  {
    id: 2,
    title: "Weekend Networking Mixer: Tech Professionals",
    description: "Connect with fellow tech professionals over coffee and snacks. Share experiences, discuss industry trends, and build meaningful relationships with your neighbors who work in similar fields.",
    category: "Social",
    date: "2026-02-02",
    time: "4:00 PM - 6:00 PM",
    location: "Rooftop Lounge",
    speakerName: "Anjali Reddy",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_13336fa15-1763296279999.png",
    speakerImageAlt: "Professional headshot of Indian female community manager with long black hair wearing teal blazer and warm smile",
    attendeeCount: 22,
    maxAttendees: 30,
    isRsvped: false,
    categoryType: "social"
  },
  {
    id: 3,
    title: "Mini-Hackathon: Build a Chrome Extension",
    description: "Collaborate with fellow developers to build a functional Chrome extension in 3 hours. Learn about browser APIs, manifest files, and deployment. Perfect for beginners and intermediate developers looking to expand their portfolio.",
    category: "Workshop",
    date: "2026-02-05",
    time: "2:00 PM - 5:00 PM",
    location: "Co-working Space, 2nd Floor",
    speakerName: "Karthik Menon",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_12808dda9-1763293603056.png",
    speakerImageAlt: "Professional headshot of Indian male senior developer with short black hair and glasses wearing casual blue shirt",
    attendeeCount: 12,
    maxAttendees: 20,
    isRsvped: true,
    categoryType: "tech"
  },
  {
    id: 4,
    title: "Financial Planning for Young Professionals",
    description: "Master the basics of personal finance, investment strategies, and tax planning. Learn how to build an emergency fund, start investing in mutual funds, and plan for long-term financial goals while living in a PG.",
    category: "Professional",
    date: "2026-02-07",
    time: "7:00 PM - 8:30 PM",
    location: "Conference Room A",
    speakerName: "Deepa Krishnan",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_17fe48960-1763298299490.png",
    speakerImageAlt: "Professional headshot of Indian female financial advisor with shoulder-length black hair wearing formal grey suit and confident expression",
    attendeeCount: 15,
    maxAttendees: 25,
    isRsvped: false,
    categoryType: "life"
  },
  {
    id: 5,
    title: "Career Growth: From IC to Tech Lead",
    description: "Industry expert session with a Staff Engineer from a leading tech unicorn. Discover the skills, mindset shifts, and strategies needed to transition from individual contributor to technical leadership roles.",
    category: "Networking",
    date: "2026-02-08",
    time: "6:30 PM - 8:00 PM",
    location: "Main Hall",
    speakerName: "Vikram Patel",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1f3f78660-1763295972306.png",
    speakerImageAlt: "Professional headshot of Indian male staff engineer with short black hair and beard wearing black polo shirt with tech company logo",
    attendeeCount: 24,
    maxAttendees: 30,
    isRsvped: false,
    categoryType: "tech"
  },
  {
    id: 6,
    title: "Sunday Brunch & Board Games",
    description: "Relax and unwind with your PG community over a delicious brunch spread. Enjoy classic board games, card games, and casual conversations. Perfect way to make new friends and de-stress after a busy week.",
    category: "Social",
    date: "2026-02-09",
    time: "11:00 AM - 2:00 PM",
    location: "Dining Area",
    speakerName: "Meera Iyer",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_17591a98c-1763295472530.png",
    speakerImageAlt: "Professional headshot of Indian female event coordinator with long black hair wearing casual orange top and friendly smile",
    attendeeCount: 28,
    maxAttendees: 35,
    isRsvped: false,
    categoryType: "social"
  },
  {
    id: 7,
    title: "Mental Health & Stress Management Workshop",
    description: "Learn practical techniques for managing work stress, anxiety, and maintaining mental wellness. Interactive session covering mindfulness practices, breathing exercises, and building healthy coping mechanisms for urban professionals.",
    category: "Professional",
    date: "2026-02-10",
    time: "5:00 PM - 6:30 PM",
    location: "Wellness Room",
    speakerName: "Dr. Arjun Nair",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1357c962e-1763300639289.png",
    speakerImageAlt: "Professional headshot of Indian male clinical psychologist with short black hair wearing white coat and compassionate expression",
    attendeeCount: 16,
    maxAttendees: 20,
    isRsvped: false,
    categoryType: "life"
  },
  {
    id: 8,
    title: "Product Management 101: From Idea to Launch",
    description: "Comprehensive workshop on product management fundamentals. Learn about user research, roadmap planning, stakeholder management, and metrics that matter. Ideal for engineers looking to transition into PM roles.",
    category: "Workshop",
    date: "2026-02-12",
    time: "6:00 PM - 8:30 PM",
    location: "Training Room",
    speakerName: "Sneha Gupta",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1080cd3cc-1763296113306.png",
    speakerImageAlt: "Professional headshot of Indian female senior product manager with shoulder-length black hair wearing professional navy blazer and confident smile",
    attendeeCount: 14,
    maxAttendees: 25,
    isRsvped: false,
    categoryType: "tech"
  }];


  const mockPastEvents = [
  {
    id: 101,
    title: "React Performance Optimization Workshop",
    date: "Jan 20, 2026",
    location: "Co-working Space",
    attendees: 18,
    speakerName: "Amit Kumar",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_18e1867d5-1763295472204.png",
    speakerImageAlt: "Professional headshot of Indian male frontend developer with short black hair wearing casual grey t-shirt",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1dfbc27cd-1766500363073.png",
    imageAlt: "Modern co-working space with laptops and developers collaborating on React code displayed on large monitors"
  },
  {
    id: 102,
    title: "Startup Pitch Night",
    date: "Jan 15, 2026",
    location: "Main Hall",
    attendees: 32,
    speakerName: "Riya Malhotra",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_17fe48960-1763298299490.png",
    speakerImageAlt: "Professional headshot of Indian female startup founder with long black hair wearing formal black blazer and confident expression",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_136ebe11f-1764672595819.png",
    imageAlt: "Professional presentation setup with entrepreneur presenting startup pitch on stage with audience seated in modern venue"
  },
  {
    id: 103,
    title: "Yoga & Meditation Session",
    date: "Jan 12, 2026",
    location: "Rooftop",
    attendees: 24,
    speakerName: "Kavya Rao",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1ae819c95-1763294232847.png",
    speakerImageAlt: "Professional headshot of Indian female yoga instructor with long black hair tied in bun wearing comfortable yoga attire and peaceful expression",
    image: "https://images.unsplash.com/photo-1685977648886-2344df7aab68",
    imageAlt: "Serene rooftop yoga session with group of people in meditation poses on yoga mats during golden hour sunset"
  },
  {
    id: 104,
    title: "Data Science Career Panel",
    date: "Jan 8, 2026",
    location: "Conference Room",
    attendees: 28,
    speakerName: "Suresh Babu",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1f3f78660-1763295972306.png",
    speakerImageAlt: "Professional headshot of Indian male data scientist with short black hair and glasses wearing formal blue shirt",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1446fb370-1769005534635.png",
    imageAlt: "Professional panel discussion with data science experts seated at table with microphones and engaged audience in conference room"
  }];


  const mockRecommendedEvents = mockEvents?.filter((event) => [2, 4, 7]?.includes(event?.id));

  const handleRsvp = (eventId, isRsvped) => {
    setRsvpedEvents((prev) => {
      const newSet = new Set(prev);
      if (isRsvped) {
        newSet?.add(eventId);
      } else {
        newSet?.delete(eventId);
      }
      return newSet;
    });
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSelectedSort('date');
  };

  const filteredAndSortedEvents = useMemo(() => {
    let filtered = [...mockEvents];

    if (selectedCategory !== 'all') {
      filtered = filtered?.filter((event) => event?.categoryType === selectedCategory);
    }

    switch (selectedSort) {
      case 'popular':
        filtered?.sort((a, b) => b?.attendeeCount - a?.attendeeCount);
        break;
      case 'capacity':
        filtered?.sort((a, b) => {
          const aAvailable = a?.maxAttendees - a?.attendeeCount;
          const bAvailable = b?.maxAttendees - b?.attendeeCount;
          return bAvailable - aAvailable;
        });
        break;
      case 'date':
      default:
        filtered?.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
    }

    return filtered;
  }, [selectedCategory, selectedSort]);

  const eventsWithRsvpStatus = filteredAndSortedEvents?.map((event) => ({
    ...event,
    isRsvped: rsvpedEvents?.has(event?.id)
  }));

  return (
    <div className="min-h-screen bg-background">
      <AuthenticatedHeader />
      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
        <div className="space-y-6 md:space-y-8">
          <WelcomeBanner
            userName={mockUserData?.name}
            pgName={mockUserData?.pgName}
            upcomingCount={eventsWithRsvpStatus?.length} />


          <QuickStats stats={mockUserData?.stats} />

          <EventFilters
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedSort={selectedSort}
            onSortChange={setSelectedSort}
            onClearFilters={handleClearFilters} />


          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Calendar" size={24} color="var(--color-primary)" />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground">
                    Upcoming Events
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {eventsWithRsvpStatus?.length} events available at your location
                  </p>
                </div>
              </div>
            </div>

            {eventsWithRsvpStatus?.length > 0 ?
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                {eventsWithRsvpStatus?.map((event) =>
              <EventCard
                key={event?.id}
                {...event}
                onRsvp={handleRsvp} />

              )}
              </div> :

            <EmptyState type="noEvents" onAction={handleClearFilters} />
            }
          </div>

          <RecommendedEvents
            events={mockRecommendedEvents?.map((event) => ({
              ...event,
              isRsvped: rsvpedEvents?.has(event?.id)
            }))}
            onRsvp={handleRsvp} />


          <PastEvents events={mockPastEvents} />
        </div>
      </main>
      <footer className="bg-surface border-t border-border mt-12 md:mt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Users" size={24} color="var(--color-primary)" />
                </div>
                <span className="text-xl font-semibold text-foreground">CommonGround</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Transforming PG common areas into micro-campuses for young professionals in Bangalore.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="transition-smooth hover:text-primary cursor-pointer">About Us</li>
                <li className="transition-smooth hover:text-primary cursor-pointer">How It Works</li>
                <li className="transition-smooth hover:text-primary cursor-pointer">Community Guidelines</li>
                <li className="transition-smooth hover:text-primary cursor-pointer">Privacy Policy</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Icon name="Mail" size={16} />
                  <span>hello@commonground.in</span>
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="Phone" size={16} />
                  <span>+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="MapPin" size={16} />
                  <span>Bangalore, Karnataka</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} CommonGround. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>);

};

export default ResidentDashboard;