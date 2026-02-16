import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthenticatedHeader from '../../components/ui/AuthenticatedHeader';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import EventHeader from './components/EventHeader';
import SpeakerInfo from './components/SpeakerInfo';
import EventDescription from './components/EventDescription';
import RSVPSection from './components/RSVPSection';
import TestimonialsSection from './components/TestimonialsSection';
import RelatedEvents from './components/RelatedEvents';

const EventDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setTimeout(() => setIsLoading(false), 500);
  }, []);

  const eventData = {
    id: "evt-001",
    title: "Building Scalable Microservices with Node.js",
    category: "Tech & Career",
    date: "2026-02-15",
    time: "6:00 PM - 8:00 PM",
    duration: "2 hours",
    location: "Stanza Living - Koramangala",
    venue: "Common Area, 2nd Floor",
    attendeeCount: 28,
    maxAttendees: 35,
    price: null,
    isFeatured: true,
    description: `Join us for an intensive hands-on workshop on building production-ready microservices architecture using Node.js and modern cloud technologies.\n\nThis session will cover real-world patterns and best practices used by leading tech companies to build scalable, maintainable distributed systems. You'll learn how to design service boundaries, implement inter-service communication, handle failures gracefully, and deploy your services to the cloud.\n\nWhether you're a backend developer looking to level up your architecture skills or a full-stack engineer wanting to understand distributed systems better, this workshop will provide practical knowledge you can apply immediately in your projects.`,
    learningObjectives: [
    "Design microservices architecture with proper service boundaries and domain-driven design principles",
    "Implement RESTful APIs and event-driven communication patterns using message queues",
    "Set up service discovery, load balancing, and API gateway patterns for production environments",
    "Handle distributed transactions, data consistency, and failure scenarios in microservices",
    "Deploy and monitor microservices using Docker, Kubernetes, and cloud-native tools",
    "Implement authentication, authorization, and security best practices across services"],

    targetAudience: "This workshop is ideal for backend developers with 1-3 years of experience, full-stack engineers looking to understand distributed systems, and anyone interested in modern cloud-native architecture patterns. Basic knowledge of Node.js and REST APIs is recommended.",
    prerequisites: [
    "Laptop with Node.js 18+ and Docker installed",
    "Basic understanding of JavaScript/Node.js and REST APIs",
    "Familiarity with Git and command line tools",
    "GitHub account for accessing workshop materials"],

    materialsNeeded: [
    "Laptop with stable internet connection",
    "Code editor (VS Code recommended)",
    "Postman or similar API testing tool",
    "Notebook for taking notes"],

    postEventResources: "All attendees will receive access to complete source code, architecture diagrams, deployment scripts, and a curated list of resources for further learning. You'll also get lifetime access to our private Slack community for ongoing support."
  };

  const speakerData = {
    name: "Arjun Mehta",
    title: "Senior Backend Engineer",
    company: "Flipkart",
    tier: "Headliner",
    experience: 8,
    sessionsHosted: 12,
    rating: 4.9,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f2277bfd-1763295470977.png",
    imageAlt: "Professional headshot of Indian male software engineer with short black hair wearing navy blue shirt in modern office setting",
    bio: "Arjun is a Senior Backend Engineer at Flipkart with over 8 years of experience building large-scale distributed systems. He has led the architecture and implementation of multiple microservices platforms handling millions of requests per day. Previously, he worked at Amazon and Swiggy, where he specialized in building high-performance APIs and event-driven architectures. Arjun is passionate about sharing knowledge and has mentored over 50 engineers in their journey to becoming better backend developers.",
    expertise: [
    "Node.js & Express",
    "Microservices Architecture",
    "Docker & Kubernetes",
    "AWS & Cloud Infrastructure",
    "System Design",
    "Database Design",
    "API Development",
    "Message Queues"]

  };

  const testimonialsData = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Full Stack Developer at Razorpay",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_11a4d8839-1763298800548.png",
    avatarAlt: "Professional headshot of Indian female developer with long black hair wearing white blouse in bright office environment",
    rating: 5,
    comment: "Arjun\'s workshop was incredibly practical and well-structured. The hands-on exercises helped me understand microservices patterns that I could immediately apply at work. The best part was learning about real-world challenges and how to handle them. Highly recommend for anyone serious about backend development!",
    eventDate: "December 2025"
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Backend Engineer at Zomato",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f3f78660-1763295972306.png",
    avatarAlt: "Professional headshot of Indian male engineer with short black hair and beard wearing blue shirt in modern workspace",
    rating: 5,
    comment: "This was one of the most valuable tech sessions I\'ve attended. Arjun\'s deep expertise in distributed systems really showed through. He explained complex concepts in a way that was easy to understand and provided practical code examples. The networking with other developers was an added bonus!",
    eventDate: "November 2025"
  },
  {
    id: 3,
    name: "Sneha Patel",
    role: "Software Engineer at PhonePe",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_176466544-1763300999354.png",
    avatarAlt: "Professional headshot of Indian female software engineer with shoulder-length black hair wearing red top in contemporary office",
    rating: 5,
    comment: "Amazing session! Arjun covered everything from basic concepts to advanced patterns. The Docker and Kubernetes deployment section was particularly helpful. I\'ve already started implementing some of these patterns in my current project. Worth every minute!",
    eventDate: "January 2026"
  },
  {
    id: 4,
    name: "Karthik Reddy",
    role: "Tech Lead at Swiggy",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f2277bfd-1763295470977.png",
    avatarAlt: "Professional headshot of Indian male tech lead with short black hair wearing formal black shirt in professional setting",
    rating: 4,
    comment: "Great workshop with lots of practical insights. Arjun's experience at top companies really came through in the examples he shared. The only suggestion would be to have more time for Q&A, but overall an excellent learning experience that I'd recommend to my team members.",
    eventDate: "December 2025"
  }];


  const relatedEventsData = [
  {
    id: "evt-002",
    title: "System Design Fundamentals for Interviews",
    description: "Master the art of system design interviews with real-world examples and practice sessions. Learn how to approach design problems, make trade-offs, and communicate your solutions effectively.",
    category: "Tech & Career",
    date: "2026-02-22",
    time: "7:00 PM - 9:00 PM",
    location: "Zolo Stays - Indiranagar",
    speakerName: "Vikram Singh",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_15f4bcc5c-1768260747914.png",
    attendeeCount: 18,
    maxAttendees: 25,
    isRsvped: false
  },
  {
    id: "evt-003",
    title: "Weekend Networking Mixer",
    description: "Connect with fellow tech professionals over coffee and conversations. A casual meetup to expand your network, share experiences, and discover collaboration opportunities in a relaxed setting.",
    category: "Social & Chill",
    date: "2026-02-16",
    time: "4:00 PM - 6:00 PM",
    location: "Colive - HSR Layout",
    speakerName: "Ananya Krishnan",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_143fbdab1-1769274786305.png",
    attendeeCount: 32,
    maxAttendees: 40,
    isRsvped: false
  }];


  const handleRSVP = (eventId) => {
    console.log('RSVP for event:', eventId);
  };

  const handleWaitlist = (eventId) => {
    console.log('Joined waitlist for event:', eventId);
  };

  const handleCalendarExport = (event) => {
    console.log('Exporting to calendar:', event?.title);
  };

  const handleBackToDashboard = () => {
    navigate('/resident-dashboard');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm md:text-base text-muted-foreground">Loading event details...</p>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <AuthenticatedHeader />
      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
        <Button
          variant="ghost"
          size="default"
          onClick={handleBackToDashboard}
          iconName="ArrowLeft"
          iconPosition="left"
          className="mb-6">

          Back to Dashboard
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <div className="lg:col-span-2 space-y-6 md:space-y-8">
            <EventHeader event={eventData} />
            <SpeakerInfo speaker={speakerData} />
            <EventDescription event={eventData} />
            <TestimonialsSection testimonials={testimonialsData} />
          </div>

          <div className="lg:col-span-1">
            <RSVPSection
              event={eventData}
              onRSVP={handleRSVP}
              onWaitlist={handleWaitlist}
              onCalendarExport={handleCalendarExport} />

          </div>
        </div>

        <div className="mt-8 md:mt-12">
          <RelatedEvents events={relatedEventsData} onRsvp={handleRSVP} />
        </div>
      </main>
      <footer className="bg-surface border-t border-border mt-12 md:mt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Users" size={24} color="var(--color-primary)" />
                </div>
                <span className="text-xl font-semibold text-foreground">CommonGround</span>
              </div>
              <p className="text-sm md:text-base text-muted-foreground">
                Transforming PG common areas into micro-campuses for young professionals in Bangalore.
              </p>
            </div>

            <div>
              <h3 className="text-base md:text-lg font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => navigate('/resident-dashboard')}
                    className="text-sm md:text-base text-muted-foreground hover:text-primary transition-smooth">

                    Dashboard
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/host-a-session')}
                    className="text-sm md:text-base text-muted-foreground hover:text-primary transition-smooth">

                    Host a Session
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/for-startups')}
                    className="text-sm md:text-base text-muted-foreground hover:text-primary transition-smooth">

                    For Startups
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-base md:text-lg font-semibold text-foreground mb-4">Contact</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm md:text-base text-muted-foreground">
                  <Icon name="Mail" size={16} />
                  <span>hello@commonground.in</span>
                </li>
                <li className="flex items-center gap-2 text-sm md:text-base text-muted-foreground">
                  <Icon name="Phone" size={16} />
                  <span>+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-2 text-sm md:text-base text-muted-foreground">
                  <Icon name="MapPin" size={16} />
                  <span>Bangalore, Karnataka</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-sm md:text-base text-muted-foreground">
              &copy; {new Date()?.getFullYear()} CommonGround. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>);

};

export default EventDetails;