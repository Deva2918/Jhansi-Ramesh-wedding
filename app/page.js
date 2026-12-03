'use client';

import React, { useState, useEffect, useRef, useId } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { MapPin, CheckCircle, Volume2, VolumeX, Loader2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Marcellus, Great_Vibes, Cormorant_Garamond } from 'next/font/google';

// Font definitions
const marcellus = Marcellus({ weight: '400', subsets: ['latin'] });
const greatVibes = Great_Vibes({ weight: '400', subsets: ['latin'] });
const cormorant = Cormorant_Garamond({ weight: ['400', '500', '600', '700'], subsets: ['latin'] });

const INVITATION_DATA = {
  couple: {
    groom: {
      name: "Ramesh",
      shortName: "Ramesh",
      parents: "",
      image: "/assets/groom.jpg"
    },
    bride: {
      name: "Jhansi",
      shortName: "Jhansi",
      parents: "",
      image: "/assets/bride.jpg"
    }
  },
  weddingDate: "2026-12-18T20:04:00",
  events: [
    {
      id: "pelli-kuthuru",
      title: "Pelli Kuthuru",
      date: "Wednesday, 16th December 2026",
      time: "Morning",
      venue: "Manyatha Arcade",
      mapUrl: "https://maps.app.goo.gl/5f8o9aWzrDU6vh8H9",
      align: "right",
      topPct: "8%"
    },
    {
      id: "haldi",
      title: "Haldi",
      date: "Wednesday, 16th December 2026",
      time: "Afternoon",
      venue: "Manyatha Arcade",
      dressCode: "Yellow",
      mapUrl: "https://maps.app.goo.gl/5f8o9aWzrDU6vh8H9",
      align: "left",
      topPct: "32%"
    },
    {
      id: "mehandi-sangeeth",
      title: "Mehandi & Sangeeth",
      date: "Thursday, 17th December 2026",
      time: "",
      venue: "Manyatha Arcade",
      mapUrl: "https://maps.app.goo.gl/5f8o9aWzrDU6vh8H9",
      align: "right",
      topPct: "57%"
    },
    {
      id: "wedding",
      title: "Wedding Day",
      date: "Friday, 18th December 2026",
      time: "08:04 PM",
      venue: "Padmavathi Parinaya Kalyana Vedika",
      mapUrl: "https://share.google/0ZVxJKoMQRk4mo8zT",
      align: "left",
      topPct: "82%"
    }
  ],
  galleryImages: [
    "photo-1.jpg",
    "photo-2.jpg",
    "photo-3.jpg",
    "photo-4.jpg",
    "photo-5.jpg",
    "photo-6.jpg",
    "photo-7.jpg",
    "photo-8.jpg",
    "photo-9.jpg",
    "photo-10.jpg"
  ]
};

const CEREMONY_OPTIONS = [
  "Pelli Kuthuru",
  "Haldi",
  "Mehandi & Sangeeth",
  "Wedding Day"
];

// Torn-paper photo frame: the photo sits in a hand-torn shape with a dark, ragged edge.
const TORN_PHOTO_PATH = "M275.8 130.0 L275.0 131.4 L274.6 132.7 L274.4 134.1 L273.5 135.4 L272.6 136.8 L271.8 138.1 L271.8 139.4 L271.5 140.7 L271.1 142.1 L271.1 143.4 L270.7 144.7 L270.8 146.1 L270.6 147.4 L270.1 148.7 L270.0 150.1 L269.6 151.4 L269.3 152.7 L269.5 154.1 L269.1 155.4 L268.9 156.8 L268.4 158.1 L267.5 159.3 L266.8 160.5 L266.5 161.8 L265.8 163.1 L265.1 164.3 L264.3 165.5 L263.3 166.6 L261.7 167.5 L260.3 168.4 L259.2 169.5 L258.1 170.5 L256.8 171.4 L255.7 172.4 L255.1 173.6 L254.5 174.8 L253.4 175.8 L252.5 176.8 L252.0 178.1 L251.2 179.2 L250.5 180.3 L250.1 181.6 L249.4 182.8 L248.9 184.0 L248.4 185.3 L247.8 186.6 L247.4 187.9 L246.6 189.1 L246.2 190.4 L245.5 191.6 L245.1 193.0 L244.3 194.3 L243.5 195.4 L242.4 196.4 L241.7 197.6 L240.8 198.8 L239.6 199.7 L238.3 200.5 L237.5 201.7 L236.5 202.8 L235.6 204.0 L234.3 204.7 L233.2 205.7 L232.3 206.9 L231.2 207.9 L230.2 209.0 L229.4 210.4 L228.5 211.6 L227.7 212.9 L227.0 214.4 L226.0 215.6 L225.2 217.1 L224.4 218.6 L223.3 219.7 L222.0 220.7 L220.7 221.6 L219.5 222.6 L217.9 223.2 L216.5 224.0 L215.0 224.7 L213.4 225.3 L211.9 225.9 L210.4 226.5 L208.8 227.0 L206.9 227.1 L205.3 227.6 L203.5 227.7 L201.9 228.0 L200.2 228.4 L198.6 228.8 L196.9 228.9 L195.2 229.0 L193.6 229.4 L192.0 229.8 L190.4 230.2 L188.8 230.3 L187.3 231.0 L185.6 231.2 L184.0 231.6 L182.5 232.0 L180.8 232.2 L179.3 232.8 L177.8 233.5 L176.2 233.8 L174.6 234.2 L173.1 234.8 L171.4 235.0 L169.8 235.2 L168.1 235.3 L166.5 235.5 L164.9 235.7 L163.2 235.7 L161.5 235.6 L159.9 235.5 L158.2 235.5 L156.6 235.2 L154.9 235.6 L153.3 235.7 L151.6 236.0 L150.0 236.1 L148.3 236.6 L146.7 236.6 L145.0 237.1 L143.3 237.6 L141.6 237.8 L139.9 238.1 L138.1 238.6 L136.4 239.0 L134.6 239.6 L132.8 240.2 L130.9 240.8 L129.1 240.9 L127.3 241.0 L125.6 240.9 L123.8 240.8 L122.0 240.8 L120.3 240.6 L118.5 240.5 L116.8 239.9 L115.1 239.5 L113.6 238.7 L111.9 238.2 L110.4 237.4 L108.6 237.1 L107.2 236.1 L105.5 235.6 L104.0 234.9 L102.6 233.9 L101.1 233.0 L99.6 232.4 L98.0 231.8 L96.4 231.4 L94.8 230.8 L93.2 230.1 L91.8 229.3 L90.1 228.8 L88.5 228.4 L86.9 227.7 L85.4 227.0 L84.1 226.0 L82.7 225.2 L81.2 224.4 L80.0 223.4 L78.9 222.1 L77.7 221.0 L76.9 219.5 L76.0 218.1 L75.2 216.7 L74.3 215.3 L73.3 214.1 L72.2 213.1 L71.5 211.5 L70.8 210.1 L69.9 208.9 L68.9 207.8 L67.9 206.7 L67.0 205.5 L65.9 204.5 L65.0 203.4 L64.1 202.3 L62.9 201.4 L61.9 200.3 L60.9 199.3 L59.6 198.5 L58.3 197.7 L57.0 196.8 L55.8 195.9 L54.6 195.0 L53.5 194.0 L52.4 193.0 L51.5 191.9 L50.7 190.7 L49.8 189.6 L48.9 188.4 L48.5 187.0 L48.1 185.7 L47.5 184.4 L46.9 183.2 L47.0 181.6 L46.8 180.1 L46.5 178.8 L46.1 177.5 L45.9 176.1 L45.7 174.7 L45.6 173.3 L45.0 172.1 L44.5 170.9 L44.0 169.7 L43.5 168.5 L42.6 167.4 L42.2 166.2 L41.8 165.0 L40.9 163.9 L40.4 162.6 L39.9 161.4 L39.0 160.3 L38.4 159.1 L38.1 157.9 L37.1 156.8 L36.7 155.5 L36.4 154.3 L35.7 153.1 L35.5 151.8 L35.3 150.5 L34.8 149.3 L34.6 148.0 L34.1 146.8 L33.9 145.5 L33.5 144.2 L33.2 142.9 L33.2 141.6 L33.0 140.3 L32.2 139.1 L31.7 137.8 L30.7 136.6 L29.5 135.3 L28.6 134.0 L27.4 132.7 L26.4 131.4 L25.2 130.0 L24.2 128.6 L23.1 127.2 L22.6 125.8 L21.8 124.3 L21.1 122.9 L20.7 121.4 L19.9 119.9 L19.7 118.5 L18.9 116.9 L18.9 115.5 L18.5 114.0 L18.7 112.5 L18.5 111.0 L18.3 109.5 L18.3 108.0 L18.7 106.5 L19.3 105.1 L19.5 103.6 L20.0 102.2 L20.3 100.8 L20.9 99.4 L21.3 97.9 L21.9 96.5 L22.4 95.1 L23.0 93.7 L23.2 92.2 L23.4 90.7 L24.1 89.3 L24.6 87.9 L25.2 86.5 L25.6 85.0 L26.7 83.8 L27.4 82.5 L28.0 81.1 L29.4 80.0 L30.3 78.7 L31.8 77.7 L32.6 76.4 L34.3 75.5 L35.9 74.6 L37.6 73.7 L39.1 72.8 L40.6 71.9 L42.0 71.0 L43.6 70.2 L45.0 69.3 L46.1 68.2 L47.7 67.5 L48.8 66.4 L50.0 65.5 L51.4 64.6 L52.6 63.7 L53.3 62.3 L54.2 61.1 L55.2 60.0 L56.4 59.1 L56.9 57.6 L57.7 56.4 L58.8 55.2 L59.8 54.1 L60.6 52.8 L61.5 51.5 L62.7 50.5 L63.7 49.4 L64.8 48.3 L65.9 47.2 L67.6 46.6 L68.9 45.7 L70.4 45.0 L71.6 44.1 L73.2 43.4 L74.8 43.0 L76.2 42.2 L77.6 41.4 L79.3 41.0 L81.0 40.6 L82.6 40.2 L83.8 39.2 L85.2 38.4 L86.6 37.6 L88.0 36.9 L89.4 36.2 L90.9 35.6 L92.3 34.7 L93.8 34.2 L95.2 33.4 L96.6 32.5 L98.1 31.9 L99.5 31.0 L101.0 30.5 L102.6 30.1 L104.3 29.8 L105.8 29.3 L107.5 28.9 L109.3 29.1 L111.0 29.1 L112.7 28.9 L114.5 29.1 L116.3 29.5 L118.0 29.4 L119.6 29.3 L121.3 29.4 L122.9 29.4 L124.5 29.2 L126.2 29.5 L127.8 29.2 L129.4 29.3 L131.1 29.5 L132.6 29.3 L134.2 29.0 L135.7 28.4 L137.2 27.9 L138.8 27.8 L140.4 27.7 L142.0 27.0 L143.6 26.5 L145.1 26.0 L146.8 25.7 L148.4 25.9 L150.0 25.6 L151.6 25.7 L153.2 25.8 L154.9 25.8 L156.5 25.7 L158.1 25.9 L159.7 26.2 L161.3 26.9 L162.8 27.4 L164.4 27.9 L165.9 28.3 L167.5 28.4 L169.1 28.6 L170.6 29.0 L172.2 29.3 L173.8 29.5 L175.4 29.6 L177.0 29.7 L178.5 30.2 L180.0 30.6 L181.6 30.7 L183.1 31.1 L184.6 31.7 L186.2 31.9 L187.7 32.4 L189.3 32.7 L190.9 32.9 L192.4 33.3 L193.8 34.0 L195.1 34.9 L196.5 35.5 L197.8 36.4 L199.1 37.3 L200.5 37.9 L201.7 38.8 L203.1 39.4 L204.4 40.2 L205.5 41.2 L206.8 42.0 L207.9 43.1 L208.9 44.2 L210.2 44.9 L211.5 45.6 L213.0 46.0 L214.5 46.5 L215.9 47.0 L217.4 47.5 L219.0 47.8 L220.7 48.2 L222.1 48.8 L223.7 49.2 L225.2 49.7 L226.9 50.1 L228.8 50.3 L230.3 50.9 L231.9 51.4 L233.5 52.0 L235.3 52.4 L236.8 53.1 L238.6 53.5 L239.9 54.4 L241.2 55.3 L242.9 55.8 L244.3 56.6 L245.6 57.6 L247.0 58.4 L248.6 59.1 L250.2 59.9 L251.4 60.9 L252.8 61.8 L254.2 62.8 L255.4 63.8 L257.0 64.6 L258.5 65.5 L259.9 66.5 L261.9 67.1 L263.5 68.0 L265.0 69.0 L266.4 70.0 L267.6 71.1 L268.9 72.3 L270.0 73.5 L271.1 74.7 L272.5 75.8 L273.5 77.1 L274.2 78.5 L275.1 79.8 L275.5 81.3 L276.2 82.7 L276.5 84.3 L277.3 85.7 L277.8 87.1 L278.0 88.7 L277.8 90.3 L277.6 92.0 L277.6 93.6 L277.9 95.1 L277.5 96.7 L277.0 98.4 L276.8 99.9 L276.9 101.4 L277.2 102.8 L277.2 104.3 L277.5 105.7 L278.0 107.1 L278.1 108.6 L278.1 110.0 L278.3 111.5 L278.2 112.9 L278.1 114.4 L277.9 115.8 L278.0 117.3 L277.8 118.7 L277.4 120.1 L277.7 121.5 L277.3 123.0 L277.0 124.4 L277.0 125.8 L276.7 127.2 L276.4 128.6 Z";
const TORN_EDGE_PATH = "M279.3 130.0 L277.6 131.4 L276.9 132.8 L277.2 134.2 L275.7 135.5 L275.4 136.9 L275.3 138.3 L275.0 139.7 L274.8 141.0 L275.0 142.4 L274.4 143.8 L273.5 145.1 L273.5 146.5 L274.2 148.0 L273.0 149.2 L273.9 150.7 L273.3 152.0 L272.3 153.3 L273.0 154.8 L271.7 156.0 L271.4 157.4 L270.9 158.7 L271.0 160.2 L269.7 161.3 L269.8 162.7 L268.1 163.7 L267.8 165.1 L266.2 166.1 L265.3 167.2 L263.9 168.2 L263.5 169.5 L262.8 170.8 L261.6 171.8 L260.6 172.9 L258.6 173.6 L257.6 174.6 L257.1 175.9 L255.6 176.7 L255.6 178.2 L254.7 179.3 L254.1 180.6 L253.3 181.7 L252.4 182.8 L251.5 183.9 L251.1 185.2 L251.2 186.9 L251.1 188.4 L250.3 189.7 L257.3 195.6 L256.1 196.7 L248.7 193.7 L247.3 194.5 L247.5 196.4 L246.6 197.6 L245.6 198.7 L244.4 199.7 L243.6 200.9 L242.7 202.1 L241.7 203.2 L240.7 204.3 L239.5 205.3 L237.9 205.9 L237.4 207.5 L236.4 208.6 L235.6 210.0 L233.9 210.5 L232.8 211.5 L232.1 213.0 L231.3 214.4 L230.4 215.8 L229.0 216.6 L227.8 217.6 L227.4 219.6 L225.8 220.2 L224.7 221.4 L223.8 222.9 L222.7 224.2 L226.5 232.0 L219.9 226.0 L221.1 230.5 L216.4 226.8 L214.9 227.5 L213.5 228.4 L212.1 229.3 L210.0 229.0 L208.1 229.1 L206.4 229.5 L205.0 230.4 L203.3 230.7 L201.6 231.0 L199.8 231.0 L198.0 231.2 L196.3 231.4 L194.8 232.2 L192.8 231.6 L191.4 232.6 L189.9 233.4 L188.2 233.4 L186.8 234.4 L184.8 233.9 L183.5 235.3 L182.0 235.9 L180.1 235.6 L178.5 236.0 L177.1 237.1 L175.5 237.8 L173.6 237.0 L171.9 237.4 L170.3 237.8 L168.6 237.6 L167.0 238.4 L165.3 238.5 L163.4 237.5 L162.8 247.2 L160.1 237.6 L158.4 237.7 L156.7 237.8 L155.1 238.4 L153.3 237.5 L151.7 238.7 L150.0 238.2 L148.3 238.5 L146.6 239.0 L144.9 239.7 L143.1 240.0 L141.3 241.2 L139.5 241.9 L137.7 242.3 L135.9 242.7 L134.0 243.7 L132.1 244.6 L130.2 245.0 L128.4 244.6 L126.4 245.7 L124.7 244.8 L122.9 244.5 L120.9 245.3 L117.9 249.5 L117.3 244.7 L115.7 243.6 L113.9 243.3 L110.2 248.7 L110.7 241.7 L109.2 240.4 L107.3 240.6 L105.7 239.8 L104.5 238.2 L102.9 237.5 L101.1 237.1 L99.7 236.0 L98.3 234.9 L96.9 234.0 L94.9 234.2 L93.5 233.1 L91.5 233.1 L90.0 232.3 L88.5 231.5 L86.9 230.9 L85.5 230.0 L84.5 228.4 L83.1 227.5 L81.2 227.3 L79.8 226.4 L78.5 225.3 L76.9 224.7 L75.9 223.3 L74.8 222.0 L73.9 220.6 L72.9 219.3 L71.3 218.6 L70.3 217.4 L69.6 215.8 L68.7 214.5 L67.4 213.6 L67.2 211.6 L66.3 210.3 L64.9 209.5 L64.1 208.1 L63.1 207.0 L62.4 205.7 L61.2 204.7 L59.3 204.3 L58.1 203.4 L57.1 202.3 L55.9 201.3 L54.8 200.2 L53.6 199.2 L53.5 197.5 L52.4 196.5 L51.5 195.4 L50.1 194.5 L49.2 193.3 L47.7 192.5 L47.8 190.7 L46.5 189.9 L46.4 188.2 L45.5 187.1 L45.4 185.5 L44.1 184.6 L44.7 182.7 L43.6 181.7 L43.9 180.0 L43.0 178.9 L42.7 177.5 L42.0 176.3 L42.4 174.6 L41.2 173.7 L41.4 172.1 L40.4 171.0 L40.0 169.7 L39.6 168.5 L38.5 167.4 L38.2 166.1 L38.0 164.8 L37.4 163.5 L36.7 162.4 L36.1 161.1 L34.9 160.1 L34.4 158.8 L33.6 157.6 L33.3 156.3 L33.5 154.9 L33.3 153.6 L32.9 152.3 L32.8 151.0 L32.1 149.7 L32.4 148.3 L25.0 148.1 L31.3 145.8 L30.7 144.6 L30.4 143.3 L30.0 141.9 L29.6 140.6 L29.0 139.4 L28.1 138.1 L27.8 136.7 L26.4 135.4 L25.3 134.1 L24.7 132.8 L22.9 131.4 L21.6 130.0 L21.0 128.6 L19.9 127.1 L18.3 125.6 L18.1 124.2 L16.9 122.7 L16.0 121.1 L14.6 119.5 L14.5 118.0 L14.7 116.5 L14.2 115.0 L13.5 113.3 L14.0 111.9 L14.2 110.4 L14.2 108.8 L13.9 107.2 L14.3 105.7 L16.3 104.5 L16.3 103.0 L17.1 101.6 L10.2 98.5 L17.4 98.5 L18.9 97.3 L19.3 95.8 L19.1 94.2 L19.7 92.8 L21.0 91.6 L20.1 89.7 L20.7 88.3 L21.6 86.9 L21.5 85.2 L22.7 84.0 L22.8 82.3 L24.0 81.1 L25.1 79.9 L26.1 78.6 L27.1 77.3 L28.3 76.1 L29.0 74.7 L31.0 73.9 L32.2 72.8 L33.2 71.5 L35.3 70.9 L37.0 70.0 L38.8 69.2 L40.6 68.5 L41.2 67.1 L43.4 66.6 L45.1 65.9 L45.8 64.5 L46.9 63.4 L48.8 62.9 L49.7 61.7 L50.8 60.6 L51.4 59.2 L52.9 58.4 L53.8 57.1 L54.3 55.6 L56.1 55.0 L56.3 53.2 L57.5 52.2 L58.4 50.9 L59.1 49.4 L60.7 48.7 L61.3 47.1 L62.7 46.2 L64.2 45.5 L65.8 44.9 L67.1 43.9 L68.4 42.9 L70.1 42.4 L71.1 41.1 L72.2 40.0 L74.0 39.5 L75.7 39.1 L76.9 38.0 L78.4 37.3 L80.2 36.9 L81.2 35.6 L82.6 34.7 L81.3 30.0 L85.9 33.8 L87.4 33.0 L88.6 31.8 L90.4 31.6 L91.3 29.9 L93.2 29.9 L94.6 28.8 L96.0 28.0 L98.0 28.2 L99.4 27.2 L101.4 27.4 L103.3 27.6 L104.6 26.6 L106.6 27.0 L108.5 27.1 L110.1 26.8 L111.8 26.6 L113.7 26.8 L115.2 26.3 L117.0 26.5 L119.0 27.3 L120.5 26.6 L122.5 27.6 L124.2 27.8 L125.7 27.4 L127.2 26.7 L128.9 26.9 L130.5 26.3 L132.1 26.1 L133.8 26.7 L135.3 25.6 L137.0 25.9 L138.5 24.9 L140.2 24.8 L141.8 25.2 L143.4 24.5 L145.0 23.7 L146.7 23.2 L148.3 23.8 L150.0 23.7 L151.7 23.0 L153.3 23.0 L155.0 23.6 L156.7 23.2 L158.2 24.1 L159.9 23.9 L161.6 24.1 L163.2 24.2 L164.8 24.7 L166.4 25.3 L169.1 19.4 L169.5 26.4 L171.0 27.0 L172.7 27.2 L174.3 27.3 L175.9 27.4 L177.4 28.3 L179.1 28.0 L180.8 28.0 L182.2 28.8 L184.0 28.5 L185.7 28.6 L187.5 28.5 L188.7 29.7 L190.6 29.4 L192.0 30.1 L193.9 29.9 L195.2 30.8 L196.9 31.2 L198.3 31.8 L200.1 31.9 L201.1 33.5 L202.8 33.6 L203.8 35.0 L204.9 36.4 L206.7 36.4 L210.2 33.8 L208.5 39.4 L209.8 40.2 L211.4 40.6 L212.0 42.3 L213.2 43.2 L214.6 43.9 L219.6 39.9 L217.0 45.6 L219.1 45.4 L220.3 46.3 L221.8 46.9 L223.4 47.3 L224.9 47.9 L226.9 47.9 L229.2 47.8 L230.2 48.9 L232.4 48.8 L233.6 49.9 L235.7 50.0 L237.3 50.6 L239.6 50.5 L241.1 51.4 L242.2 52.4 L244.4 52.6 L245.5 53.8 L246.6 54.8 L253.2 51.9 L249.8 56.3 L250.9 57.5 L252.2 58.5 L254.3 58.9 L256.0 59.7 L256.8 61.1 L257.9 62.2 L260.5 62.5 L261.9 63.5 L263.5 64.4 L265.4 65.2 L265.9 66.7 L267.5 67.7 L269.6 68.3 L271.0 69.4 L272.8 70.3 L273.7 71.7 L275.3 72.8 L283.2 71.0 L276.7 75.7 L278.2 76.8 L278.6 78.4 L279.3 79.9 L279.6 81.4 L280.3 82.9 L280.4 84.5 L281.2 85.9 L280.8 87.8 L281.5 89.2 L286.6 89.3 L280.8 92.6 L280.6 94.3 L281.5 95.6 L281.4 97.3 L281.4 98.8 L281.8 100.3 L282.5 101.7 L282.6 103.2 L282.5 104.8 L283.0 106.2 L282.7 107.8 L282.6 109.3 L282.7 110.8 L282.7 112.3 L282.6 113.8 L283.6 115.2 L283.6 116.7 L283.5 118.2 L282.3 119.8 L282.2 121.2 L282.2 122.7 L281.8 124.2 L280.9 125.7 L280.4 127.1 L279.0 128.6 Z";

function TornPhotoFrame({ src, alt }) {
  const clipId = `torn-${useId().replace(/:/g, '')}`;
  return (
    <motion.svg
      viewBox="0 0 300 260"
      role="img"
      aria-label={alt}
      className="w-full max-w-[300px] h-auto mx-auto drop-shadow-[0_6px_10px_rgba(60,30,10,0.25)]"
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={TORN_PHOTO_PATH} />
        </clipPath>
      </defs>
      <path d={TORN_EDGE_PATH} fill="#2E2622" opacity="0.9" />
      <image href={src} x="0" y="0" width="300" height="260" preserveAspectRatio="xMidYMin slice" clipPath={`url(#${clipId})`} />
    </motion.svg>
  );
}

function TimelineEventItem({ evt, idx }) {
  const itemRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start end", "center center"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [0.8, 1]);
  const y = useTransform(scrollYProgress, [0, 0.6], [40, 0]);

  const isAlignRight = evt.align === 'right';
  const eventImage = INVITATION_DATA.galleryImages[idx % INVITATION_DATA.galleryImages.length];

  return (
    <motion.div 
      ref={itemRef}
      style={{ opacity, scale, y, top: evt.topPct}}
      className={`absolute w-full z-20 flex items-center ${isAlignRight ? 'flex-row' : 'flex-row-reverse'}`}
    >
      <div className={`w-[50%] flex items-center justify-center ${isAlignRight ? 'pr-3' : 'pl-3'}`}>
        <img 
          src={`/assets/${eventImage}`} 
          alt={evt.title} 
          className="w-50 h-50 sm:w-50 sm:h-50 object-contain drop-shadow-lg hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = `https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=300&q=80`;
          }}
        />
      </div>

      <div className={`w-[50%] text-center ${isAlignRight ? 'text-left pl-1' : 'text-right pr-1'}`}>
        <h2 className={`${marcellus.className} text-[1.2rem] sm:text-sm text-[#76181C] tracking-[0.01em] font-medium`}>{evt.title}</h2>
        <p className={`${cormorant.className} text-[1rem] text-gray-800 font-bold`}>{evt.date}{evt.time ? ` · ${evt.time}` : ""}</p>
        <p className={`${cormorant.className} text-[0.85rem] text-gray-700 font-medium leading-snug`}>{evt.venue}</p>

        {evt.dressCode && (
          <p className={`${marcellus.className} text-[0.55rem] text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded-full w-max ${isAlignRight ? '' : 'ml-auto'} uppercase tracking-[0.1em] mt-0.5`}>
            Theme: {evt.dressCode}
          </p>
        )}

        <a 
          href={evt.mapUrl} 
          target="_blank" 
          rel="noopener noreferrer" 
          className={`${marcellus.className} inline-flex items-center gap-1 mt-1 text-[#76181C] text-[0.55rem] tracking-[0.12em] uppercase font-medium border border-[#76181C] rounded-full px-2.5 py-0.5 hover:bg-[#76181C] hover:text-white transition shadow-sm`}
        >
          <MapPin className="w-2.5 h-2.5" /> Map
        </a>
      </div>
    </motion.div>
  );
}

export default function WeddingInvitation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const heroVideoRef = useRef(null);
  const templeVideoRef = useRef(null);
  const exitVideoRef = useRef(null);
  const formRef = useRef(null);

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [attendingStatus, setAttendingStatus] = useState('');
  const [selectedCeremonies, setSelectedCeremonies] = useState({});
  const [checkboxError, setCheckboxError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start end", "end start"]
  });

  const pathLength = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);

  useEffect(() => {
    const target = new Date(INVITATION_DATA.weddingDate).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleOpenInvitation = () => {
    setIsOpen(true);
    
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => console.log("Audio play error:", err));
    }

    [heroVideoRef, templeVideoRef, exitVideoRef].forEach((ref) => {
      if (ref.current) {
        ref.current.play().catch((err) => console.log("Video play error:", err));
      }
    });
  };

  const handleCheckboxChange = (ceremony) => {
    setSelectedCeremonies(prev => {
      const updated = { ...prev, [ceremony]: !prev[ceremony] };
      if (Object.values(updated).some(val => val)) {
        setCheckboxError(false);
      }
      return updated;
    });
  };

  const handleRsvpSubmit = async (e) => {
    e.preventDefault();

    if (attendingStatus === 'yes') {
      const hasSelectedOne = Object.values(selectedCeremonies).some(val => val);
      if (!hasSelectedOne) {
        setCheckboxError(true);
        return;
      }
    }

    setIsSubmitting(true);

    try {
      const formElement = formRef.current;
      const formData = new FormData(formElement);
      
      const urlEncodedData = new URLSearchParams();
      for (const [key, value] of formData.entries()) {
        urlEncodedData.append(key, value);
      }

      await fetch(formElement.action, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: urlEncodedData.toString(),
      });

      setIsSubmitting(false);
      setSubmitted(true);
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } catch (error) {
      console.error("RSVP submission error:", error);
      setIsSubmitting(false);
      setSubmitted(true);
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
  };

  return (
    <div className={`min-h-screen bg-[#FDFBF2] text-[#3D2E24] ${cormorant.className} selection:bg-amber-100 selection:text-amber-900 relative`}>

      <audio ref={audioRef} src="/wedding-music.mp3" loop />

      {isOpen && (
        <button
          onClick={toggleAudio}
          className="fixed bottom-6 right-6 z-40 p-3 bg-[#671418] text-amber-100 rounded-full shadow-2xl border border-amber-300 hover:scale-110 transition-transform"
          aria-label="Toggle Audio"
        >
          {isPlaying ? <Volume2 className="w-5 h-5 animate-pulse" /> : <VolumeX className="w-5 h-5 opacity-70" />}
        </button>
      )}

      <AnimatePresence>
        {!isOpen && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-start p-6 text-center overflow-hidden bg-[linear-gradient(to_bottom,#F2F2F1_0%,#EFE6E6_22%,#EEDFE0_45%,#EFE5E5_70%,#F3EFEE_100%)]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 w-full h-full bg-cover bg-[position:center_25%] bg-no-repeat pointer-events-none"
              style={{ backgroundImage: "url('/assets/entry-scene.webp')" }}
            />
            <div className="relative z-10 w-full max-w-sm flex flex-col items-center justify-center space-y-1.5 pt-[13svh] [text-shadow:0_0_6px_#F0E4E4,0_0_14px_#F0E4E4]">
              <p className={`${marcellus.className} tracking-[0.14em] uppercase text-[0.72rem] text-[#76181C] font-medium`}>
                THE WEDDING OF
              </p>

              <div className="space-y-0.5 text-[#76181C] py-0.5">
                <h1 className={`${greatVibes.className} text-[2.75rem] sm:text-6xl text-[#76181C] leading-[1.1]`}>
                  {INVITATION_DATA.couple.bride.shortName}
                </h1>
                <p className={`${greatVibes.className} text-2xl text-[#76181C] my-0 leading-tight`}>&</p>
                <h1 className={`${greatVibes.className} text-[2.75rem] sm:text-6xl text-[#76181C] leading-[1.1]`}>
                  {INVITATION_DATA.couple.groom.shortName}
                </h1>
              </div>

              <p className={`${marcellus.className} tracking-[0.14em] uppercase text-[0.72rem] text-[#76181C] font-medium pt-0.5`}>
                18 DECEMBER 2026
              </p>

              <p className={`${cormorant.className} text-xs tracking-[0.08em] uppercase text-[#76181C]/90 font-medium max-w-[240px] leading-tight`}>
                Padmavathi Parinaya Kalyana Vedika
              </p>

              <div className="pt-3">
                <button
                  onClick={handleOpenInvitation}
                  className={`${marcellus.className} px-7 py-2.5 bg-[#671418] hover:bg-[#76181C] text-[#FFFDF9] text-[0.72rem] tracking-[0.14em] uppercase font-medium rounded-md border-2 border-amber-400/80 shadow-md hover:scale-105 transition-transform`}
                >
                  OPEN INVITATION
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-md mx-auto min-h-screen bg-[#FDFBF2] shadow-2xl border-x border-amber-200/50">

        <section className="relative h-[100lvh] flex flex-col items-center justify-start p-6 text-center overflow-hidden bg-[linear-gradient(to_bottom,#F2F2F1_0%,#EFE6E6_22%,#EEDFE0_45%,#EFE5E5_70%,#F3EFEE_100%)]">
          {/* Full-bleed like the entry screen; 100lvh so it also fills behind Safari's floating toolbar. Opaque MP4 with the page gradient baked in (no transparent video: it flickers/flashes on phones). */}
          <video
            ref={heroVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            webkit-playsinline="true"
            x-webkit-airplay="allow"
            poster="/assets/hero-temple-poster.jpg"
            className="absolute inset-0 w-full h-full object-cover object-bottom z-0 pointer-events-none"
            src="/assets/hero-temple-bg.mp4"
          />

          <div className="relative z-10 w-full flex flex-col items-center justify-center space-y-2.5 pt-[21svh]">
            <p className={`${marcellus.className} tracking-[0.14em] text-[0.72rem] uppercase text-[#76181C] font-medium`}>
              || Shree Ganeshay Namah ||
            </p>

            <div className="space-y-0 text-[#76181C] py-1">
              <h1 className={`${greatVibes.className} text-6xl text-[#76181C]`}>
                {INVITATION_DATA.couple.bride.shortName}
              </h1>
              <p className={`${greatVibes.className} text-3xl text-[#76181C] my-0`}>&</p>
              <h1 className={`${greatVibes.className} text-6xl text-[#76181C]`}>
                {INVITATION_DATA.couple.groom.shortName}
              </h1>
            </div>

            <p className={`${marcellus.className} tracking-[0.14em] text-[0.72rem] uppercase text-[#76181C] font-medium pt-1`}>
              Friday, December 18, 2026
            </p>

            <p className={`${cormorant.className} text-xs tracking-[0.08em] uppercase text-[#76181C]/90 font-medium max-w-[260px] leading-relaxed`}>
               Padmavathi Parinaya Kalyana Vedika
            </p>
          </div>
        </section>

        <section className="relative py-14 px-8 text-center shadow-inner overflow-hidden">
          <video
            ref={templeVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            webkit-playsinline="true"
            x-webkit-airplay="allow"
            className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
            src="/assets/temple-scenery.mp4"
          />

          <div className="relative z-10 space-y-1 pt-2">
            <h2 className={`${marcellus.className} text-3xl text-[#76181C] tracking-[0.01em]`}>The Couple</h2>
            <p className={`${cormorant.className} text-sm text-[#76181C]/80 italic`}>
              Two families, many blessings, one timeless celebration.
            </p>
          </div>

          <div className="relative z-10 pt-6 pb-4 px-4">
            <TornPhotoFrame src={INVITATION_DATA.couple.bride.image} alt={INVITATION_DATA.couple.bride.name} />

            <div className="mt-3 space-y-1">
              <h3 className={`${greatVibes.className} text-3xl text-[#76181C]`}>{INVITATION_DATA.couple.bride.name}</h3>
              {INVITATION_DATA.couple.bride.parents && (<>
                <p className={`${marcellus.className} tracking-[0.14em] text-[0.72rem] uppercase text-[#76181C] font-medium pt-1`}>DAUGHTER OF</p>
                <p className={`${cormorant.className} text-sm text-gray-800 font-medium`}>{INVITATION_DATA.couple.bride.parents}</p>
              </>)}
            </div>
          </div>

          <div className="relative z-10 w-full my-3 flex justify-center">
            <img src="/assets/gold-divider.png" alt="Divider" className="w-64 max-w-full h-auto opacity-90" />
          </div>

          <div className="relative z-10 pt-2 pb-4 px-4">
            <TornPhotoFrame src={INVITATION_DATA.couple.groom.image} alt={INVITATION_DATA.couple.groom.name} />

            <div className="mt-3 space-y-1">
              <h3 className={`${greatVibes.className} text-3xl text-[#76181C]`}>{INVITATION_DATA.couple.groom.name}</h3>
              {INVITATION_DATA.couple.groom.parents && (<>
                <p className={`${marcellus.className} tracking-[0.14em] text-[0.72rem] uppercase text-[#76181C] font-medium pt-1`}>SON OF</p>
                <p className={`${cormorant.className} text-sm text-gray-800 font-medium`}>{INVITATION_DATA.couple.groom.parents}</p>
              </>)}
            </div>
          </div>
        </section>

        <section 
          className="relative w-full aspect-[2.1/1] bg-cover bg-center bg-no-repeat overflow-hidden shadow-md"
          style={{ backgroundImage: "url('/assets/countdown-wall.jpg')" }}
        >
          <div className="absolute top-[50%] inset-x-[7.5%] bottom-[20%] grid grid-cols-4 items-center text-center">
            <div className="flex items-center justify-center">
              <span className={`${marcellus.className} text-2xl sm:text-3xl text-[#6D3412] drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]`}>
                {String(timeLeft.days).padStart(2, '0')}
              </span>
            </div>
            <div className="flex items-center justify-center">
              <span className={`${marcellus.className} text-2xl sm:text-3xl text-[#6D3412] drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]`}>
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
            </div>
            <div className="flex items-center justify-center">
              <span className={`${marcellus.className} text-2xl sm:text-3xl text-[#6D3412] drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]`}>
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
            </div>
            <div className="flex items-center justify-center">
              <span className={`${marcellus.className} text-2xl sm:text-3xl text-[#6D3412] drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]`}>
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>
        </section>

        <section 
          ref={timelineRef}
          className="relative pt-6 px-3 shadow-inner overflow-hidden flex flex-col"
          style={{ backgroundColor: '#fbebb3' }}
        >
          <div className="absolute inset-0 z-0 flex flex-col w-full h-full pointer-events-none">
            <div className="w-full h-1/3 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/assets/journey-bg.jpg')" }} />
            <div className="w-full h-1/3 bg-cover bg-center bg-no-repeat scale-y-[-1]" style={{ backgroundImage: "url('/assets/journey-bg.jpg')" }} />
            <div className="w-full h-1/3 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/assets/journey-bg.jpg')" }} />
          </div>

          <div className="absolute top-0 inset-x-0 w-full h-8 bg-repeat-x bg-contain z-20 pointer-events-none" style={{ backgroundImage: "url('/assets/kalyana-mandapam/gallery-toranam.png')" }} />
          <motion.img 
            initial={{ y: 20, opacity: 0.8 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src="/assets/kalyana-mandapam/gallery-parasol.png" 
            alt="" 
            aria-hidden="true"
            className="absolute -right-6 top-10 w-28 sm:w-36 h-auto pointer-events-none z-20 opacity-85 rotate-1 drop-shadow-md"
          />
          <motion.img 
            initial={{ y: 20, opacity: 0.8 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src="/assets/kalyana-mandapam/gallery-parasol.png" 
            alt="" 
            aria-hidden="true"
            className="absolute -left-6 top-10 w-28 sm:w-36 h-auto pointer-events-none z-20 opacity-85 rotate-70 drop-shadow-md"
          />
          <div className="text-center space-y-1 relative z-20 pt-32 mb-4">
            <h2 className={`${greatVibes.className} text-5xl text-[#76181C]`}>The Wedding Journey</h2>
            <p className={`${cormorant.className} text-sm text-[#76181C]/80 italic`}>
              Walk with us, function to function, to the sacred hour.
            </p>
          </div>

          <div className="relative w-full aspect-[400/1400] max-w-md mx-auto z-10">
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 400 1400" fill="none">
              <path
                d="M 215 50 Q 80 130 90 265 Q 100 400 300 490 Q 420 540 210 680 Q -10 820 210 960 Q 430 1100 90 1240 Q -30 1350 280 1460 Q 310 1500 200 1540"
                stroke="#76181C"
                strokeWidth="3.5"
                strokeDasharray="6 14"
                strokeLinecap="round"
                opacity="0.25"
              />
              <motion.path
                d="M 215 50 Q 80 130 90 265 Q 100 400 300 490 Q 420 540 210 680 Q -10 820 210 960 Q 430 1100 90 1240 Q -30 1350 280 1460 Q 310 1500 200 1540"
                stroke="#76181C"
                strokeWidth="4"
                strokeDasharray="6 14"
                strokeLinecap="round"
                style={{ pathLength }}
                animate={{ strokeDashoffset: [40, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </svg>

            {INVITATION_DATA.events.map((evt, idx) => (
              <TimelineEventItem key={evt.id} evt={evt} idx={idx} />
            ))}
          </div>
        </section>

        <section 
          className="relative py-14 shadow-inner overflow-hidden"
          style={{ 
            backgroundColor: '#fbebb3',
            backgroundImage: "url('/assets/rsvp.jpg')",
          }}
        >
          <div className="max-w-xs mx-auto text-center space-y-4 relative z-10 pt-2">
            <h2 className={`${greatVibes.className} text-4xl text-[#76181C]`}>Bless Us With Your Presence</h2>
            <p className={`${cormorant.className} text-sm text-gray-700 italic`}>Please grace us with your response so we may reserve your place at our celebration.</p>

            {submitted ? (
              <div className={`${cormorant.className} p-4 bg-green-50 text-green-800 rounded-xl text-sm border border-green-200 shadow-sm`}>
                <CheckCircle className="w-8 h-8 mx-auto text-green-600 mb-1" />
                Your gracious response has been received. We eagerly look forward to celebrating together!
              </div>
            ) : (
              <form 
                ref={formRef}
                action="https://docs.google.com/forms/d/e/1FAIpQLSeSVtc6uAxQaw2MOVCeOrZlA-IxqZWl-5dffp17LSw_AIs1YA/formResponse" 
                onSubmit={handleRsvpSubmit} 
                className="space-y-3 text-left"
              >
                <div>
                  <label className={`${marcellus.className} block text-[0.68rem] tracking-[0.1em] uppercase text-[#76181C] font-semibold mb-1`}>
                    Your Esteemed Name
                  </label>
                  <input 
                    type="text" 
                    name="entry.1405437147"
                    required 
                    placeholder="Enter your full name" 
                    className={`${cormorant.className} w-full p-2.5 bg-white rounded-lg border border-amber-300 text-sm focus:outline-none focus:ring-1 focus:ring-[#76181C] shadow-inner`}
                  />
                </div>

                <div>
                  <label className={`${marcellus.className} block text-[0.68rem] tracking-[0.1em] uppercase text-[#76181C] font-semibold mb-1`}>
                    Will You Grace Us With Your Presence?
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className={`${cormorant.className} flex items-center justify-center gap-2 p-2.5 bg-white rounded-lg border border-amber-300 text-sm cursor-pointer shadow-sm hover:border-[#76181C] transition`}>
                      <input 
                        type="radio" 
                        name="entry.837843677" 
                        value="With joy, I/We will be there"
                        checked={attendingStatus === 'yes'}
                        onChange={() => setAttendingStatus('yes')}
                        required
                        className="accent-[#76181C]" 
                      />
                      With joy, I/We will be there
                    </label>
                    <label className={`${cormorant.className} flex items-center justify-center gap-2 p-2.5 bg-white rounded-lg border border-amber-300 text-sm cursor-pointer shadow-sm hover:border-[#76181C] transition`}>
                      <input 
                        type="radio" 
                        name="entry.837843677" 
                        value="With regret, I/We cannot"
                        checked={attendingStatus === 'no'}
                        onChange={() => setAttendingStatus('no')}
                        required
                        className="accent-[#76181C]" 
                      />
                      With regret, I/We cannot
                    </label>
                  </div>
                </div>

                <AnimatePresence>
                  {attendingStatus === 'yes' && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-3 pt-1 border-t border-amber-300/50 overflow-hidden"
                    >
                      <div>
                        <label className={`${marcellus.className} block text-[0.68rem] tracking-[0.1em] uppercase text-[#76181C] font-semibold mb-1`}>
                          Total Guests Attending (Including You)
                        </label>
                        <input 
                          type="text" 
                          name="entry.1282873364"
                          defaultValue="1"
                          placeholder="e.g., 2"
                          className={`${cormorant.className} w-full p-2.5 bg-white rounded-lg border border-amber-300 text-sm focus:outline-none focus:ring-1 focus:ring-[#76181C] shadow-inner`}
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className={`${marcellus.className} block text-[0.68rem] tracking-[0.1em] uppercase text-[#76181C] font-semibold`}>
                            Select Ceremonies You Will Honor Us Attending:
                          </label>
                        </div>
                        <div className={`space-y-1.5 bg-white/60 p-2.5 rounded-lg border ${checkboxError ? 'border-red-500 bg-red-50/40' : 'border-amber-300/70'} shadow-inner`}>
                          {CEREMONY_OPTIONS.map((ceremony, idx) => (
                            <label key={idx} className={`${cormorant.className} flex items-center gap-2.5 text-sm cursor-pointer text-gray-800 hover:text-[#76181C]`}>
                              <input 
                                type="checkbox" 
                                name="entry.1233983433" 
                                value={ceremony} 
                                checked={!!selectedCeremonies[ceremony]}
                                onChange={() => handleCheckboxChange(ceremony)}
                                className="accent-[#76181C] w-4 h-4 rounded" 
                              />
                              <span>{ceremony}</span>
                            </label>
                          ))}
                        </div>
                        {checkboxError && (
                          <p className="flex items-center gap-1 text-red-700 text-xs mt-1 font-medium">
                            <AlertCircle className="w-3.5 h-3.5" /> Please select at least one ceremony you will attend.
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label className={`${marcellus.className} block text-[0.68rem] tracking-[0.1em] uppercase text-[#76181C] font-semibold mb-1`}>
                    Blessings & Wishes for the Couple
                  </label>
                  <textarea 
                    name="entry.1884014554"
                    rows="2"
                    placeholder="Leave a heartfelt note or message for the couple..." 
                    className={`${cormorant.className} w-full p-2.5 bg-white rounded-lg border border-amber-300 text-sm focus:outline-none focus:ring-1 focus:ring-[#76181C] shadow-inner resize-none`}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className={`${marcellus.className} w-full py-3 bg-[#671418] hover:bg-[#76181C] text-amber-100 text-[0.75rem] tracking-[0.15em] uppercase font-semibold rounded-lg shadow-lg border border-amber-300/60 transition-transform hover:scale-[1.02] flex items-center justify-center gap-2 mt-2`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-pulse" /> Submitting...
                    </>
                  ) : (
                    "SEND YOUR BLESSINGS & RSVP"
                  )}
                </button>
              </form>
            )}
          </div>
        </section>

        <footer 
          className="relative py-20 px-6 text-center overflow-hidden flex flex-col items-center justify-between min-h-[580px]"
        >
          <video
            ref={exitVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            webkit-playsinline="true"
            x-webkit-airplay="allow"
            className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
            src="/assets/exit-card.mp4"
          />
          <div className="w-full max-w-xs mx-auto space-y-3 relative z-10 pt-16">
            <div className="space-y-1">
              <p className={`${cormorant.className} text-base text-[#76181C] italic font-semibold`}>We await your gracious presence</p>
              <p className={`${greatVibes.className} text-4xl text-[#76181C]`}>and your blessings</p>
              <p className={`${cormorant.className} text-2xl text-[#76181C] font-bold pt-1`}>శుభమస్తు</p>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}