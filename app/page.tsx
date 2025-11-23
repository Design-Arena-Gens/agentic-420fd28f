'use client'

import { useState } from 'react'

const profiles = [
  {
    id: 1,
    name: 'Emma van der Berg',
    description: 'Model en fotografie liefhebber uit Amsterdam',
    emoji: '👱‍♀️',
    likes: 245,
    followers: '12.5k'
  },
  {
    id: 2,
    name: 'Sophie Jansen',
    description: 'Fashion designer en trendsetter',
    emoji: '💁‍♀️',
    likes: 189,
    followers: '8.2k'
  },
  {
    id: 3,
    name: 'Lisa de Vries',
    description: 'Lifestyle blogger en reiziger',
    emoji: '🌟',
    likes: 312,
    followers: '15.7k'
  },
  {
    id: 4,
    name: 'Anna Bakker',
    description: 'Fitness coach en wellness expert',
    emoji: '💪',
    likes: 278,
    followers: '11.3k'
  },
  {
    id: 5,
    name: 'Julia Visser',
    description: 'Kunstenaar en creative director',
    emoji: '🎨',
    likes: 156,
    followers: '9.8k'
  },
  {
    id: 6,
    name: 'Mila Peters',
    description: 'Muzikant en songschrijver',
    emoji: '🎵',
    likes: 421,
    followers: '18.9k'
  },
  {
    id: 7,
    name: 'Luna Smit',
    description: 'Entrepreneur en tech innovator',
    emoji: '💻',
    likes: 203,
    followers: '13.6k'
  },
  {
    id: 8,
    name: 'Zoë de Jong',
    description: 'Chef-kok en food stylist',
    emoji: '👩‍🍳',
    likes: 367,
    followers: '16.2k'
  },
  {
    id: 9,
    name: 'Eva Mulder',
    description: 'Danseres en choreograaf',
    emoji: '💃',
    likes: 294,
    followers: '14.1k'
  }
]

export default function Home() {
  const [likedProfiles, setLikedProfiles] = useState<Set<number>>(new Set())

  const handleLike = (id: number) => {
    setLikedProfiles(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  return (
    <div className="container">
      <div className="header">
        <h1>✨ Blonde Vrouwen Gallery ✨</h1>
        <p>Ontdek inspirerende vrouwen met blonde lokken</p>
      </div>

      <div className="gallery">
        {profiles.map(profile => (
          <div
            key={profile.id}
            className="card"
            onClick={() => handleLike(profile.id)}
          >
            <div className="card-image">
              <span style={{ fontSize: '100px' }}>{profile.emoji}</span>
            </div>
            <div className="card-content">
              <h3>{profile.name}</h3>
              <p>{profile.description}</p>
              <div className="stats">
                <div className="stat">
                  <span>{likedProfiles.has(profile.id) ? '❤️' : '🤍'}</span>
                  <span>{profile.likes + (likedProfiles.has(profile.id) ? 1 : 0)}</span>
                </div>
                <div className="stat">
                  <span>👥</span>
                  <span>{profile.followers}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
