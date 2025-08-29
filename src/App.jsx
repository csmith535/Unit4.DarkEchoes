import { useState } from "react";
import { episodeList } from "./data";

export default function App() {
  // TODO
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState();

  function season() {
    return (
      <section>
        <h2>Episodes</h2>
        <ul>
          {episodes.map((episode) => (
            <li key={episode.id} onClick={() => setSelectedEpisode(episode)}>
              {episode.title}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  function episodeDetails() {
    if (!selectedEpisode) {
      return (
        <section className="details">
          <h2>Episode Details</h2>
          <p>Select an episode to get more information.</p>
        </section>
      );
    }

    return (
      <section>
        <h2>
          #{selectedEpisode.id} - {selectedEpisode.title}
        </h2>
        <p>{selectedEpisode.description}</p>
      </section>
    );
  }

  return (
    <>
      <header>
        <h1>Dark Echoes</h1>
      </header>
      <main>
        {season()}
        {episodeDetails()}
      </main>
    </>
  );
}
