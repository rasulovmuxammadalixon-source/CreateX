import React, {useState} from "react";
import { useParams, Link } from "react-router-dom";
import Footer from "../sections/Footer";
import { eventsData } from "./Events.jsx"; // Импортируем данные
import SignInModal from "../sections/SignInModal.jsx";


const Event = () => {
  const { id } = useParams();

  const [isSignInOpen, setIsSignInOpen] = useState(false);
  
  // Найти событие по ID
  const event = eventsData.find(e => e.id === parseInt(id));
  
  if (!event) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Event not found</h1>
        <Link to="/events" className="text-red-500 hover:text-red-700 underline">
          Back to Events
        </Link>
      </div>
    );
  }

  const onLoginClick = () => {
    setIsSignInOpen(true)
}

  return (
    <>
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Кнопка назад */}
          <div className="mb-6">
            <Link 
              to="/events" 
              className="inline-flex items-center text-gray-600 hover:text-red-500"
            >
              ← Back to all events
            </Link>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-8 md:p-12">
            {/* Заголовок события */}
            <div className="mb-8">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg">
                  <div className="text-3xl font-bold">{event.day}</div>
                  <div className="text-sm font-semibold">{event.month}</div>
                </div>
                <div className="text-left">
                  <p className="text-gray-600">Time: {event.time}</p>
                  <p className="text-sm text-gray-500">{event.type}</p>
                </div>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                {event.title}
              </h1>
            </div>

            {/* Контент события */}
            <div className="prose max-w-none">
              <p className="text-gray-700 mb-6">
                This is a detailed description of the event. Here you can provide
                more information about what attendees will learn, who the speaker is,
                and what to expect from this {event.type.toLowerCase()}.
              </p>
              
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <h3 className="font-bold text-lg mb-3">Event Details</h3>
                <ul className="space-y-2">
                  <li><strong>Type:</strong> {event.type}</li>
                  <li><strong>Date:</strong> {event.day} {event.month}</li>
                  <li><strong>Time:</strong> {event.time}</li>
                  <li><strong>Duration:</strong> Approximately 2-3 hours</li>
                  <li><strong>Language:</strong> English</li>
                  <li><strong>Format:</strong> Online</li>
                </ul>
              </div>

              <div className="bg-red-50 p-6 rounded-lg">
                <h3 className="font-bold text-lg mb-3">How to Join</h3>
                <p className="mb-4">
                  This event will be held online via Zoom. The link will be sent
                  to registered participants 24 hours before the event starts.
                </p>
                <button
                  onClick={onLoginClick}
                  className="font-semibold hover:text-red-500"
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />

      <SignInModal
        isOpen={isSignInOpen}
        onClose={() => setIsSignInOpen(false)}
      />
    </>
  );
};

export default Event;