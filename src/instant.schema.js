import { i } from "@instantdb/react";

const schema = i.schema({
  entities: {
    favorites: i.entity({
      unsplashId: i.string().indexed(),
      userId: i.string().indexed(),
      imageUrl: i.string(),
      fullUrl: i.string().optional(),
      author: i.string().optional(),
    }),

    reactions: i.entity({
      unsplashId: i.string().indexed(),
      userId: i.string().indexed(),
      emoji: i.string().indexed(), 
      createdAt: i.number(),
    }),

    comments: i.entity({
      unsplashId: i.string().indexed(),
      userId: i.string().indexed(),
      text: i.string(),
      createdAt: i.number(),
    }),
  },
});

export default schema;