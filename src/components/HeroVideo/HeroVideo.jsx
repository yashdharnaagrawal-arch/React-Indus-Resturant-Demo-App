/**
 * HeroVideo.jsx — Hero background video (Olive Garden style)
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * 1. What it renders
 *    A full-width background video section with a dark overlay. The headline,
 *    tagline, and CTA buttons from Home.jsx appear on top via {children}.
 *
 * 2. Where it is used (parent components)
 *    Home.jsx — wraps the hero text and buttons:
 *      <HeroVideo>
 *        <h1>Welcome to Indus Valley</h1>
 *        <button>Order Now</button>
 *      </HeroVideo>
 *
 * 3. Props it accepts
 *    - children (React node) — content displayed over the video
 *      Example: <HeroVideo><div className="hero-content">…</div></HeroVideo>
 *
 * 4. Key React concepts used
 *    - useState    → tracks which video slot ('a' or 'b') is visible
 *    - useRef      → direct access to <video> DOM elements (no re-render on change)
 *    - useEffect   → starts playback on mount; attaches "ended" listener
 *    - useCallback → stable helper functions so effects don't re-run unnecessarily
 *    - children    → special prop: anything placed between opening/closing tags
 *
 * Plays 6 video parts in sequence, then loops. Two <video> elements crossfade
 * for smooth transitions. Files live in public/videos/ → served at /videos/hero-part-*.mp4
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import './HeroVideo.css'

// Paths to video files in public/videos/ (6 parts = longer continuous hero)
const HERO_VIDEO_PARTS = [
  '/videos/hero-part-1.mp4',
  '/videos/hero-part-2.mp4',
  '/videos/hero-part-3.mp4',
  '/videos/hero-part-4.mp4',
  '/videos/hero-part-5.mp4',
  '/videos/hero-part-6.mp4',
]

function HeroVideo({ children }) {
  // Refs point to the two <video> elements in the DOM
  const videoARef = useRef(null)
  const videoBRef = useRef(null)
  // Ref for current part index (doesn't trigger re-render when changed)
  const partIndexRef = useRef(0)
  // 'a' or 'b' — which video is currently visible (opacity 1)
  const [activeSlot, setActiveSlot] = useState('a')

  // Set video source URL and load it
  const setVideoSource = useCallback((videoEl, index) => {
    if (!videoEl) return

    const src = HERO_VIDEO_PARTS[index]
    if (videoEl.getAttribute('data-src') !== src) {
      videoEl.src = src
      videoEl.setAttribute('data-src', src)
      videoEl.load()
    }
  }, [])

  // Play a specific part from the start
  const playPart = useCallback(async (videoEl, index) => {
    if (!videoEl) return

    setVideoSource(videoEl, index)
    videoEl.currentTime = 0

    try {
      await videoEl.play()
    } catch {
      // Browser may block autoplay until user interacts with page
    }
  }, [setVideoSource])

  // Load next part in background (standby video) for seamless switch
  const preloadPart = useCallback(
    (videoEl, index) => {
      setVideoSource(videoEl, index)
    },
    [setVideoSource],
  )

  // When current video ends → swap to the other slot, play next part, preload the one after.
  const handlePartEnded = useCallback(() => {
    const currentIndex = partIndexRef.current
    const nextIndex = (currentIndex + 1) % HERO_VIDEO_PARTS.length // loop back to 0
    const preloadIndex = (nextIndex + 1) % HERO_VIDEO_PARTS.length

    setActiveSlot((slot) => {
      const nextSlot = slot === 'a' ? 'b' : 'a'
      const nextVideo = nextSlot === 'a' ? videoARef.current : videoBRef.current
      const standbyVideo = nextSlot === 'a' ? videoBRef.current : videoARef.current

      playPart(nextVideo, nextIndex)
      preloadPart(standbyVideo, preloadIndex)
      return nextSlot
    })

    partIndexRef.current = nextIndex
  }, [playPart, preloadPart])

  // On mount: start part 1, preload part 2
  useEffect(() => {
    const firstVideo = videoARef.current
    const secondVideo = videoBRef.current

    playPart(firstVideo, 0)
    preloadPart(secondVideo, 1)
    partIndexRef.current = 0
  }, [playPart, preloadPart])

  // Re-attach "ended" listener whenever the visible video slot switches (A ↔ B).
  useEffect(() => {
    const activeVideo =
      activeSlot === 'a' ? videoARef.current : videoBRef.current

    if (!activeVideo) return undefined

    activeVideo.addEventListener('ended', handlePartEnded)
    return () => activeVideo.removeEventListener('ended', handlePartEnded)
  }, [activeSlot, handlePartEnded])

  return (
    <section id="video-section-og" className="video-banner-section">
      <div className="video-banner-wrapper">
        {/* Two videos alternate — CSS opacity crossfade between them */}
        <video
          ref={videoARef}
          className={`hero-video ${activeSlot === 'a' ? 'hero-video--active' : 'hero-video--inactive'}`}
          muted          // required for autoplay in browsers
          playsInline    // prevents fullscreen on iOS
          preload="auto"
          aria-hidden="true"
        />
        <video
          ref={videoBRef}
          className={`hero-video ${activeSlot === 'b' ? 'hero-video--active' : 'hero-video--inactive'}`}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        {/* children = headline + buttons passed from Home.jsx */}
        <div className="video-banner-overlay">{children}</div>
      </div>
    </section>
  )
}

export default HeroVideo
