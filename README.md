# Real-Time Gallery Interaction App

A multi-user real-time image gallery built with **React**, **InstantDB**, and **Tailwind CSS**.  
Users can view images, react with emojis, add comments, and see all interactions update instantly across users.

---

##  Live Demo

https://realtimegallaryy.vercel.app/
---

##  Tech Stack

- **React (Functional Components)**
- **Vite**
- **Tailwind CSS**
- **InstantDB** – real-time sync
- **Zustand** – user state
- **Axios** – Unsplash API
- **Lucide Icons**

---

##  Features

### Gallery
- Infinite image loading from Unsplash
- Scrollable responsive grid
- Full-screen image modal

### Real-Time Interactions
- Emoji reactions (live sync)
- Real-time comments
- Favorites support
- Multi-user simulation with random identities

### Activity Feed
- Global real-time feed
- Shows reactions & comments instantly
- Sorted by most recent activity

---

##  Real-Time Sync

Powered by **InstantDB**:
- `useQuery()` keeps UI synced automatically
- `transact()` handles real-time writes
- No manual WebSocket handling required

---

## InstantDB Schema

### Reactions
```ts
unsplashId
userId
emoji
createdAt


**how to run it**

step-1 go to this realtime_gallary folder
        `cd realtime_gallary`
 step-2 install all dependency
        `npm install`

step-3 set up your .env credetials 
        go to "https://unsplash.com/"  && "https://www.instantdb.com/" to set up your crediantials
        then add it in .env 
        
step-4 now run your programe
        `npm run dev` 