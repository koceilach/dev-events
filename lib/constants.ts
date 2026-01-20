export type EventItem = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};
export const events: EventItem[] = [
  {
    title: 'AI Conference 2024',
    slug: 'ai-conference-2024',
    location: 'San Francisco, CA',
    date: 'October 26-28, 2024',
    time: '9:00 AM - 5:00 PM PST',
    image: '/images/event1.png',
  },
  {
    title: 'DevOps Summit',
    slug: 'devops-summit',
    location: 'Austin, TX',
    date: 'November 12-14, 2024',
    time: '10:00 AM - 6:00 PM CST',
    image: '/images/event2.png',
  },
  {
    title: 'Cybersecurity Expo',
    slug: 'cybersecurity-expo',
    location: 'New York, NY',
    date: 'December 1-3, 2024',
    time: '8:30 AM - 4:30 PM EST',
    image: '/images/event3.png',
  },
  {
    title: 'Web3 Con',
    slug: 'web3-con',
    location: 'Miami, FL',
    date: 'January 15-17, 2025',
    time: '11:00 AM - 7:00 PM EST',
    image: '/images/event4.png',
  },
  {
    title: 'Frontend Masters Workshop',
    slug: 'frontend-masters-workshop',
    location: 'Online',
    date: 'February 5-6, 2025',
    time: '9:00 AM - 1:00 PM PST',
    image: '/images/event5.png',
  },
  {
    title: 'Data Science Symposium',
    slug: 'data-science-symposium',
    location: 'Chicago, IL',
    date: 'March 20-22, 2025',
    time: '10:00 AM - 5:00 PM CST',
    image: '/images/event6.png',
  },
];
