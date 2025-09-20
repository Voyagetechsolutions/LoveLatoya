import React, { useState, useRef, useEffect, useMemo } from "react";
import { Heart } from "lucide-react";
import styles from "./TimelineEnvelope.module.css";
import photo5 from "../assets/photo5.jpg";
import photo6 from "../assets/photo6.jpg";
import photo7 from "../assets/photo7.jpg";
import photo8 from "../assets/photo8.jpg";
import photo9 from "../assets/photo9.jpg";
import photo10 from "../assets/photo10.jpg";
import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";
import video3 from "../assets/video3.mp4";
import video4 from "../assets/video4.mp4";
import video5 from "../assets/video5.mp4";

interface Milestone {
  id: number;
  date: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image?: string;
  video?: string;
}

const TimelineSection = () => {
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);

  const milestones: Milestone[] = useMemo(() => [
    { id: 7, date: "Cherished Memory", title: "Our Favorite Picture", description: "A beautiful memory forever captured.", icon: <Heart className="w-6 h-6" />, image: photo5 },
    { id: 8, date: "Cherished Memory", title: "Playville date", description: "A beautiful memory forever captured.", icon: <Heart className="w-6 h-6" />, image: photo6 },
    { id: 9, date: "Cherished Memory", title: "Birthday photo shoot", description: "A beautiful memory forever captured.", icon: <Heart className="w-6 h-6" />, image: photo7 },
    { id: 10, date: "Cherished Memory", title: "Fairy Cafe Date", description: "A beautiful memory forever captured.", icon: <Heart className="w-6 h-6" />, image: photo8 },
    { id: 11, date: "Cherished Memory", title: "Hillside Birthday", description: "A beautiful memory forever captured.", icon: <Heart className="w-6 h-6" />, image: photo9 },
    { id: 12, date: "Cherished Memory", title: "Us", description: "A beautiful memory forever captured.", icon: <Heart className="w-6 h-6" />, image: photo10 },
    { id: 13, date: "Special Video", title: "Our Love Story - Video 1", description: "A special video memory.", icon: <Heart className="w-6 h-6" />, video: video1 },
    { id: 14, date: "Special Video", title: "Our Love Story - Video 2", description: "A special video memory.", icon: <Heart className="w-6 h-6" />, video: video2 },
    { id: 15, date: "Special Video", title: "Our Love Story - Video 3", description: "A special video memory.", icon: <Heart className="w-6 h-6" />, video: video3 },
    { id: 16, date: "Special Video", title: "Our Love Story - Video 4", description: "A special video memory.", icon: <Heart className="w-6 h-6" />, video: video4 },
    { id: 17, date: "Special Video", title: "Our Love Story - Video 5", description: "A special video memory.", icon: <Heart className="w-6 h-6" />, video: video5 }
  ], []);

  const images = useMemo(() => milestones.filter(m => m.image), [milestones]);
  const videoMilestones = useMemo(() => milestones.filter(m => m.video), [milestones]);
  const [videoVisibleCount, setVideoVisibleCount] = useState(0);

  // Envelope image sequence logic
  useEffect(() => {
    if (open) {
      let timeout: NodeJS.Timeout;
      if (images.length > 0 && currentIndex < images.length) {
        timeout = setTimeout(() => {
          setOpen(false); // Close envelope after 3 seconds
          setTimeout(() => {
            if (currentIndex < images.length - 1) {
              setCurrentIndex(currentIndex + 1);
              setOpen(true); // Reopen envelope for next image
            }
          }, 500); // Short delay before showing next image
        }, 3000); // 3 seconds per image
      }
      return () => clearTimeout(timeout);
    } else {
      // Only reset if sequence is finished
      if (currentIndex >= images.length - 1) {
        setCurrentIndex(0);
      }
    }
  }, [open, images, currentIndex]);

  // Video fade-in sequence logic
  useEffect(() => {
    if (videoMilestones.length > 0 && videoVisibleCount < videoMilestones.length) {
      const interval = setInterval(() => {
        setVideoVisibleCount((prev) => prev + 1);
      }, 1500); // 1.5 seconds between fade-ins
      return () => clearInterval(interval);
    }
  }, [videoMilestones, videoVisibleCount]);

  return (
    <>
      <section className="py-20 px-4 bg-gradient-dreamy relative overflow-hidden">
        {/* Envelope UI */}
        <div
          className={`${styles.envelope} ${open ? styles.open : ""}`}
          onClick={() => setOpen((prev) => !prev)}
          tabIndex={0}
          role="button"
          aria-label="Open Love Timeline Envelope"
        >
          <div className={styles["envelope-flap"]}></div>
          <div className={styles["envelope-label"]}>
            {!open ? "Open Envelope" : ""}
          </div>
          <div className={styles["envelope-content"]}>
            <div ref={timelineRef} className="relative">
              {open && images.length > 0 && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 transition-all duration-700">
                  <img
                    src={images[currentIndex].image}
                    alt={images[currentIndex].title}
                    className="w-full h-full object-contain fullscreen-image"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Our moments video section */}
      <section className="py-20 px-4 bg-gradient-dreamy relative overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-romantic text-4xl md:text-5xl text-gradient-romantic mb-8 text-center">Our moments</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videoMilestones.slice(0, videoVisibleCount).map((milestone, idx) => (
              <div key={milestone.id} className="fade-in-video">
                <video
                  src={milestone.video}
                  autoPlay
                  muted
                  controls
                  className="w-full h-64 object-cover rounded-xl shadow-lg"
                />
                <h3 className="font-elegant text-xl text-love-deep mt-4 text-center">{milestone.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default TimelineSection;
