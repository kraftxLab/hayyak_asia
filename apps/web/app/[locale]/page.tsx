import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { FloatingEmergencyButton } from '@/components/features/FloatingEmergencyButton';
import Image from 'next/image';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <HomePageContent />;
}

function HomePageContent() {
  const t = useTranslations('home');
  const tCommon = useTranslations('common');
  const tNav = useTranslations('navigation');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section - Doha 2030 Branding */}
      <section className="relative overflow-hidden hero-pattern">
        {/* Light cream background */}
        <div className="absolute inset-0 bg-doha-cream" />

        {/* Geometric colored lines in background */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
          {/* Green line */}
          <line x1="50" y1="100" x2="400" y2="250" stroke="#8B9A46" strokeWidth="2" opacity="0.4" />
          <line x1="400" y1="250" x2="200" y2="500" stroke="#8B9A46" strokeWidth="2" opacity="0.4" />
          {/* Maroon line */}
          <line x1="800" y1="50" x2="1100" y2="300" stroke="#8D1B3D" strokeWidth="2" opacity="0.4" />
          <line x1="1100" y1="300" x2="950" y2="600" stroke="#8D1B3D" strokeWidth="2" opacity="0.4" />
          {/* Orange/coral line */}
          <line x1="100" y1="600" x2="500" y2="450" stroke="#C75B4A" strokeWidth="2" opacity="0.4" />
          <line x1="900" y1="700" x2="1150" y2="500" stroke="#C75B4A" strokeWidth="2" opacity="0.4" />
        </svg>

        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            {/* Doha 2030 Cloud Logo */}
            <div className="mb-8 animate-fade-in-down">
              <Image
                src="/images/doha-2030-logo.svg"
                alt="Doha 2030"
                width={200}
                height={160}
                className="mx-auto"
                priority
              />
            </div>

            {/* Main heading - DOHA 2030 */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-[0.15em] text-gray-800 mb-2 animate-fade-in-up">
              DOHA 2030
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl tracking-[0.2em] text-gray-600 mb-2 animate-fade-in">
              21<sup>ST</sup> ASIAN GAMES
            </p>

            {/* Tagline */}
            <p className="text-sm tracking-[0.15em] text-gray-500 uppercase mb-6 animate-fade-in">
              CANDIDATE CITY
            </p>

            {/* Sun emblem */}
            <div className="mb-8 animate-fade-in">
              <Image
                src="/images/doha-sun.svg"
                alt=""
                width={40}
                height={40}
                className="mx-auto"
              />
            </div>

            <p className="text-base md:text-lg text-gray-600 mb-10 max-w-2xl mx-auto animate-fade-in">
              Experience Asia&apos;s biggest sporting event. Discover events, book tickets, and explore venues all in one place.
            </p>

            {/* Search bar - Updated for light background */}
            <div className="max-w-xl mx-auto mb-8 animate-fade-in-up">
              <div className="relative flex items-center bg-white shadow-lg rounded-full border border-gray-200 overflow-hidden">
                <div className="absolute start-4">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="search"
                  placeholder="Search events, venues, sports..."
                  className="flex-1 py-4 ps-12 pe-4 text-gray-800 placeholder:text-gray-400 focus:outline-none bg-transparent"
                  aria-label={tCommon('search')}
                />
                <button className="px-6 py-2 me-2 bg-qatar-maroon hover:bg-qatar-maroon-dark text-white font-medium rounded-full transition-colors">
                  Search
                </button>
              </div>
            </div>

            {/* Quick access buttons - Updated colors */}
            <div className="flex flex-wrap justify-center gap-3 animate-fade-in-up relative z-10 pb-16">
              <QuickNavPill href="/events" icon={<EventsIcon />} primary>
                Events
              </QuickNavPill>
              <QuickNavPill href="/venues" icon={<VenuesIcon />}>
                Venues
              </QuickNavPill>
              <QuickNavPill href="/tickets" icon={<TicketsIcon />}>
                Tickets
              </QuickNavPill>
              <QuickNavPill href="/transport" icon={<TransportIcon />}>
                Transport
              </QuickNavPill>
            </div>
          </div>
        </div>

        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              className="fill-white"
            />
          </svg>
        </div>
      </section>

      {/* Live Ticker - Dark gray */}
      <section className="bg-gray-800 text-white py-4 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Badge className="shrink-0 bg-red-500 text-white px-3 py-1 flex items-center gap-2">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              LIVE
            </Badge>
            <div className="flex-1 overflow-hidden">
              <p className="text-gray-300 text-sm">
                No live events at the moment • Check back during the games for live updates
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recommendations Section - White background, Maroon cards */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                Recommended for You
              </h2>
              <p className="text-gray-500">Personalized picks just for you</p>
            </div>
            <Link
              href="/events"
              className="hidden md:inline-flex items-center gap-2 text-qatar-maroon hover:gap-3 font-medium transition-all"
            >
              View all
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Event cards - Maroon background */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <MaroonEventCard
              emoji="⚽"
              name="Football Finals"
              venue="Lusail Stadium"
              date="Tomorrow, 14:00"
              price="150"
              badge="Final"
              badgeColor="bg-qatar-gold text-qatar-maroon-dark"
            />
            <MaroonEventCard
              emoji="🏊"
              name="Swimming 100m"
              venue="Aquatics Centre"
              date="Tomorrow, 16:00"
              price="80"
              badge="Medal Event"
              badgeColor="bg-amber-400 text-amber-900"
            />
            <MaroonEventCard
              emoji="🏸"
              name="Badminton Mixed"
              venue="Indoor Arena"
              date="Tomorrow, 18:00"
              price="50"
              badge="Semi-Final"
              badgeColor="bg-gray-200 text-gray-700"
            />
            <MaroonEventCard
              emoji="🏃"
              name="Marathon"
              venue="Doha Corniche"
              date="Sunday, 06:00"
              price="30"
              badge="Popular"
              badgeColor="bg-green-100 text-green-700"
            />
          </div>
        </div>
      </section>

      {/* Explore the Games - Colorful cards grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Explore the Games
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Everything you need at your fingertips. Discover all the features designed to enhance your Asian Games experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Pink - Discover Asia */}
            <ColorfulCard
              href="/culture"
              icon={<GlobeIcon />}
              title="Discover Asia"
              description="Explore cultures from across the continent"
              gradient="from-pink-500 to-rose-600"
            />
            {/* Red - Emergency */}
            <ColorfulCard
              href="/emergency"
              icon={<PhoneIcon />}
              title="Emergency"
              description="Get help quickly when you need it"
              gradient="from-red-500 to-red-700"
            />
            {/* Green - Green Transport */}
            <ColorfulCard
              href="/transport"
              icon={<BusIcon />}
              title="Green Transport"
              description="Sustainable travel options"
              gradient="from-green-500 to-green-700"
            />
            {/* Blue - Seat Guide */}
            <ColorfulCard
              href="/venues"
              icon={<MapPinIcon />}
              title="Seat Guide"
              description="Find your perfect seat view"
              gradient="from-indigo-500 to-indigo-700"
            />
            {/* Teal - Sustainability */}
            <ColorfulCard
              href="/sustainability"
              icon={<LeafIcon />}
              title="Sustainability"
              description="Eco-friendly initiatives"
              gradient="from-teal-500 to-teal-700"
            />
            {/* Orange - My Schedule */}
            <ColorfulCard
              href="/tickets"
              icon={<CalendarIcon />}
              title="My Schedule"
              description="Your personalized events"
              gradient="from-orange-400 to-orange-600"
            />
          </div>
        </div>
      </section>

      {/* Discover Asia - Dark gray background (NOT black) */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">Discover Asia</h2>
              <p className="text-gray-400">Explore cultures from across the continent</p>
            </div>
            <Link href="/culture">
              <Button className="bg-qatar-maroon hover:bg-qatar-maroon-dark text-white px-6">
                Explore All
                <svg className="w-4 h-4 ms-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
            </Link>
          </div>

          {/* Country cards - horizontal scroll */}
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4">
            {[
              { code: 'JP', name: 'Japan' },
              { code: 'KR', name: 'Korea' },
              { code: 'CN', name: 'China' },
              { code: 'IN', name: 'India' },
              { code: 'TH', name: 'Thailand' },
              { code: 'QA', name: 'Qatar' },
              { code: 'SA', name: 'Saudi Arabia' },
              { code: 'ID', name: 'Indonesia' },
              { code: 'VN', name: 'Vietnam' },
              { code: 'PH', name: 'Philippines' },
            ].map((country, i) => (
              <Link
                key={i}
                href="/culture"
                className="shrink-0 group"
              >
                <div className="w-28 h-32 bg-white rounded-2xl flex flex-col items-center justify-center hover:shadow-lg hover:scale-105 cursor-pointer transition-all duration-300 border border-gray-200">
                  <span className="text-2xl font-bold text-gray-800 mb-1">{country.code}</span>
                  <span className="text-gray-500 text-sm">{country.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Eco-Friendly Transport - Light mint/green background */}
      <section className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left side - Text content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-green-300 text-green-700 rounded-full text-sm mb-4">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                Eco-Friendly Transport
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                Green Ways to Get Around
              </h2>
              <p className="text-gray-600 mb-6">
                Choose sustainable transport options and help us make the 2030 Asian Games the greenest ever. Track your carbon savings in real-time.
              </p>

              {/* Carbon saved card */}
              <div className="inline-flex items-center gap-3 px-5 py-3 bg-white rounded-xl shadow-sm border border-green-100">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Carbon saved today</p>
                  <p className="text-green-600 font-bold text-lg">2.5 kg CO<sub>2</sub></p>
                </div>
              </div>
            </div>

            {/* Right side - Transport options */}
            <div className="space-y-3">
              <TransportCard icon="🚇" label="Metro" time="3 min" eco="A+" color="green" />
              <TransportCard icon="🚌" label="Bus" time="8 min" eco="A" color="green" />
              <TransportCard icon="🚲" label="Bike" time="15 min" eco="A+" color="green" />
              <TransportCard icon="🚶" label="Walk" time="25 min" eco="A+" color="yellow" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Qatar Maroon background */}
      <section className="py-16 bg-gradient-to-br from-qatar-maroon to-qatar-maroon-dark">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatItem icon={<TrophyIcon />} number="45" suffix="+" label="Sports" gold />
            <StatItem icon={<BuildingIcon />} number="12" label="Venues" />
            <StatItem icon={<GlobeIcon />} number="46" label="Countries" />
            <StatItem icon={<UsersIcon />} number="1000" suffix="+" label="Athletes" gold />
          </div>
        </div>
      </section>

      {/* Floating Emergency Button (desktop only) */}
      <FloatingEmergencyButton />
    </div>
  );
}

// Quick nav pill button for hero section
function QuickNavPill({
  href,
  icon,
  children,
  primary = false,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`
        inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300
        ${primary
          ? 'bg-qatar-maroon text-white hover:bg-qatar-maroon-dark'
          : 'bg-white text-gray-700 border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300'
        }
      `}
    >
      {icon}
      {children}
    </Link>
  );
}

// Maroon event card component
function MaroonEventCard({
  emoji,
  name,
  venue,
  date,
  price,
  badge,
  badgeColor,
}: {
  emoji: string;
  name: string;
  venue: string;
  date: string;
  price: string;
  badge: string;
  badgeColor: string;
}) {
  return (
    <Link href="/events" className="group">
      <Card className="overflow-hidden border-0 bg-gradient-to-br from-qatar-maroon to-qatar-maroon-dark hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        <div className="p-5">
          {/* Header with emoji and badge */}
          <div className="flex items-start justify-between mb-4">
            <span className="text-4xl">{emoji}</span>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${badgeColor}`}>
              {badge}
            </span>
          </div>

          {/* Event name */}
          <h3 className="font-bold text-white text-lg mb-3">{name}</h3>

          {/* Venue */}
          <div className="flex items-center gap-2 text-white/70 text-sm mb-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            {venue}
          </div>

          {/* Date */}
          <div className="flex items-center gap-2 text-white/70 text-sm mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {date}
          </div>

          {/* Price */}
          <div className="text-white/60 text-sm">
            From <span className="text-qatar-gold font-bold text-xl">{price}</span> <span className="text-white/60">QAR</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}

// Colorful card for Explore the Games section
function ColorfulCard({
  href,
  icon,
  title,
  description,
  gradient,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
}) {
  return (
    <Link
      href={href}
      className={`group relative overflow-hidden p-6 rounded-2xl bg-gradient-to-br ${gradient} hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
    >
      {/* Icon */}
      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white mb-4">
        {icon}
      </div>

      {/* Title */}
      <h3 className="font-bold text-white text-lg mb-1">{title}</h3>

      {/* Description */}
      <p className="text-white/80 text-sm mb-4">{description}</p>

      {/* Explore link */}
      <div className="flex items-center gap-2 text-white font-medium text-sm">
        Explore
        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </Link>
  );
}

// Transport card for Eco section
function TransportCard({
  icon,
  label,
  time,
  eco,
  color,
}: {
  icon: string;
  label: string;
  time: string;
  eco: string;
  color: 'green' | 'yellow';
}) {
  const borderColor = color === 'green' ? 'border-green-300' : 'border-yellow-300';
  const iconBg = color === 'green' ? 'bg-green-100' : 'bg-yellow-100';
  const badgeBg = color === 'green' ? 'bg-green-500' : 'bg-yellow-500';

  return (
    <div className={`flex items-center gap-4 p-4 bg-white rounded-xl border-2 ${borderColor} hover:shadow-md transition-all`}>
      <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center`}>
        <span className="text-2xl">{icon}</span>
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-900">{label}</span>
          <span className={`px-2 py-0.5 ${badgeBg} text-white text-xs font-bold rounded-full`}>{eco}</span>
        </div>
        <span className="text-gray-500 text-sm">{time} away</span>
      </div>
    </div>
  );
}

// Stat item for stats section
function StatItem({
  icon,
  number,
  suffix = '',
  label,
  gold = false,
}: {
  icon: React.ReactNode;
  number: string;
  suffix?: string;
  label: string;
  gold?: boolean;
}) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center text-qatar-gold">
        {icon}
      </div>
      <div className={`text-4xl md:text-5xl font-bold mb-1 ${gold ? 'text-qatar-gold' : 'text-white'}`}>
        {number}<span className="text-qatar-gold">{suffix}</span>
      </div>
      <div className="text-white/70 font-medium">{label}</div>
    </div>
  );
}

// Icons
function EventsIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function VenuesIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function TicketsIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
    </svg>
  );
}

function TransportIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function BusIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );
}
