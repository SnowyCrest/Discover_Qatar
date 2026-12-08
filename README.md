![Frame 9](https://github.com/user-attachments/assets/b6a644b4-8ba5-42c8-ac04-8ad925eec30c)

![GitHub repo size](https://img.shields.io/github/repo-size/SnowyCrest/Discover_Qatar) 
![Website](https://img.shields.io/website?url=https%3A%2F%2Fdiscover-qatar.vercel.app/)

# 🧭 Discover Qatar
A Travel & Tourism website built with React JSX and Vite. Submission for the "Timeless Qatar" coding competition.
Built by Anas Timeridjine (SnowyCrest) and Ashish Dhakal (found-sec).

## ✨ Website Features
1. 🔎 A landing page where users can know about Qatar and see articles and new events
2. 🗺 An interactive map with markers giving info about Qatar's special places
3. ⛅ A weather widget displaying Qatar's weather forecast
4. ❔ Multiple quizzes with timers and score functionality for users to test their knowledge on Qatar
5. 📄 Reviews page where users can read and share experiences of Qatar's landmarks, add photos and comment on each other's reviews. Stored in Supabase; without Supabase keys it shows the sample reviews in `src/data/reviews.json`.
6. 📅 Upcoming events in Doha on the home page, from Google Events via [SerpApi](https://serpapi.com/google-events-api).

<table>
  <tr>
    <td>
      <img src="https://github.com/user-attachments/assets/956a9362-12da-44cc-a99b-1e1eb3d2aac8" width="350">
      <br>Landing Page
    </td>
    <td>
      <img src="https://github.com/user-attachments/assets/a3380d7f-5673-4556-b97e-94be63cb985a" width="350">
      <br>Interactive Map
    </td>
  </tr>
  <tr>
    <td>
      <img src="https://github.com/user-attachments/assets/6e6043da-6bec-49b1-b93e-12d19945bb05" width="350">
      <br>Quiz
    </td>
    <td>
      <img src="https://github.com/user-attachments/assets/fc8f6eb0-bda3-4fd7-8d7f-42afc47ed0b5" width="350">
      <br>Review Creation Card
    </td>
  </tr>
</table>

## 💻 Tech Stack
<img align="left" alt="JavaScript" width="32px" style="padding-right:10px;" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg" />
<img align="left" alt="CSS" width="32px" style="padding-right:10px;" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain.svg" />
<img align="left" alt="React" width="32px" style="padding-right:10px;" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" />
<img align="left" alt="Vitejs" width="32px" style="padding-right:10px;" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" />
<img align="left" alt="Framer Motion" width="32px" style="padding-right:10px;" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/framermotion/framermotion-original.svg" />
<img align="left" alt="Vercel" width="32px" style="padding-right:10px;" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" />
<img align="left" alt="Mapbox GL" width="32px" style="padding-right:10px;" src="https://github.com/user-attachments/assets/5e49819c-8a9d-41a4-8d16-2c52e9d0142d" />

<br clear="left" />

---

## 🚀 Getting Started

1. **Clone the repository**:
    ```bash
    git clone https://github.com/SnowyCrest/Discover_Qatar.git
    cd Discover_Qatar
    ```

2. **Install the dependencies**:
    ```bash
    npm install
    ```

3. **Set up environment variables**:
    Copy `example.env` to `.env` and add your OpenWeather and Mapbox GL keys.

4. **Run the development server**:
    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Reviews database (Supabase)

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor > New query**, paste the contents of [`supabase/schema.sql`](supabase/schema.sql) and click **Run**. This creates the `reviews` and `comments` tables, the security rules, the `review-images` storage bucket for photos, and the sample reviews.
3. In **Project Settings > API**, copy the project URL and the `anon` public key.
4. Add them as environment variables, locally in `.env` and on Vercel under **Project Settings > Environment Variables**:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

5. Redeploy on Vercel so the new variables are built in.

Visitors can read and post reviews and comments but cannot edit or delete them. Remove unwanted posts from the Supabase **Table Editor**.

## Events (SerpApi)

The home page events come from `api/events.js`, a Vercel serverless function that calls SerpApi's Google Events API and caches the result for 12 hours (about two searches a day).

1. Get an API key at [serpapi.com](https://serpapi.com/manage-api-key).
2. Add `SERPAPI_KEY` on Vercel under **Project Settings > Environment Variables** (no `VITE_` prefix, so the key is never sent to the browser), then redeploy.
3. For local development, put `SERPAPI_KEY=...` in `.env`; `npm run dev` serves `/api/events` too.
