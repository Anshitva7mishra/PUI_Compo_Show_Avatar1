# 🎨 React PUI Avatar Collection

A collection of 10 unique, high-quality avatar components built with **React**, **Tailwind CSS**, and **Framer Motion**. 

This library features a "Kawaii" flat illustration style, hover animations, and a specialized rotating gradient border component for active states.

## ✨ Features

* **10 Unique Designs:** 5 Male and 5 Female avatars with distinct styles.
* **Fully Scalable:** Built using SVGs, so they look crisp at any size.
* **Interactive:** Includes built-in hover scaling and click events using Framer Motion.
* **Active State:** Includes a separate `ActiveBorder` component for a glowing, spinning gradient effect.
* **Easy Integration:** Just drop the files into your project and import.

---

## 🚀 Getting Started

### 1. Install Dependencies
This project requires **Framer Motion** for animations and **Tailwind CSS** for styling.

```bash
npm install framer-motion
```

### 2. Project Structure
Copy the provided `components` folder into your `src` directory. Your file structure should look like this:

```text
src/
└── components/
    └── Avatars/
        ├── ActiveBorder.jsx       <-- The spinning gradient wrapper
        ├── index.js           <-- Main export file
        ├── males/             <-- Contains Male1.jsx to Male5.jsx
        └── females/           <-- Contains Female1.jsx to Female5.jsx
```



## 🛠️ Usage Guide

### 1. Basic Usage
You can import any specific avatar directly into your React components. Use Tailwind classes to control the size.

```jsx
import React from 'react';
import { Male1, Female3 } from './components/Avatars';

const UserProfile = () => {
  return (
    <div className="flex gap-4 items-center">
      {/* Basic Render */}
      <Male1 className="w-24 h-24" />
      
      {/* With Click Event */}
      <Female3 
        className="w-32 h-32 hover:drop-shadow-lg" 
        onClick={() => console.log('Avatar clicked!')} 
      />
    </div>
  );
};

export default UserProfile;
```

### 2. Using the Moving Gradient Border
To highlight a selected user or active profile, wrap the avatar component with <ActiveBorder>.

```
import React from 'react';
import { Male5 } from './components/Avatars';
import ActiveBorder from './components/ActiveBorder';

const ActiveProfile = () => {
  return (
    <div className="flex justify-center p-10">
      {/* The ActiveBorder handles the spinning glow automatically */}
      <ActiveBorder>
        <Male5 className="w-40 h-40" />
      </ActiveBorder>
    </div>
  );
};
```

### 3. Creating an Avatar Selector
If you want to map through all avatars (e.g., for a signup flow), you can create a list of data objects.

```
import React, { useState } from 'react';
import { 
  Male1, Male2, Male3, Male4, Male5,
  Female1, Female2, Female3, Female4, Female5 
} from './components/Avatars';

const AvatarSelector = () => {
  const [selected, setSelected] = useState('m1');

  const avatars = [
    { id: 'm1', Component: Male1 },
    { id: 'm2', Component: Male2 },
    { id: 'f1', Component: Female1 },
    { id: 'f2', Component: Female2 },
    // ... add the rest
  ];

  return (
    <div className="grid grid-cols-4 gap-4">
      {avatars.map(({ id, Component }) => (
        <div 
          key={id} 
          onClick={() => setSelected(id)} 
          className={`cursor-pointer rounded-full p-1 transition-all ${
            selected === id ? 'bg-blue-500 scale-105' : 'hover:bg-gray-100'
          }`}
        >
           <Component className="w-20 h-20" />
        </div>
      ))}
    </div>
  );
};
```

## ⚙️ Component Props
All Avatar components (Male1...Female5) accept the following props:

```
Prop: className Type: string Default: "w-32 h-32" Description: Tailwind classes to control width, height, margins, etc.

Prop: onClick Type: function Default: undefined Description: Callback function when the avatar is clicked.
```

## 🎨 Customization Tips
Changing Colors: To change specific colors (skin tone, shirt color, etc.), open the individual component file (e.g., src/components/Avatars/males/Male1.jsx) and modify the fill hex codes inside the SVG paths.

Changing the Border: To customize the gradient border colors, open src/components/ActiveBorder.jsx and update the Tailwind gradient classes (e.g., change from-pink-500 to from-green-400).

# Enjoy your new avatars! 🚀