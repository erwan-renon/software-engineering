import { ListCard } from "components/ListCard";
import { MainPage } from "components/main-page/MainPage";
import { PlaygroundExamples } from "playground-examples/PlaygroundExamples";
import React from "react";

export const Playground = () => {
  return (
    <MainPage>
      <h1>Playground</h1>
      <ul className="cardList">
        {PlaygroundExamples.toReversed().map((playgroundExample) => {
          return (
            <React.Fragment key={playgroundExample.id}>
              <ListCard
                document={playgroundExample}
                headingHref={`/playground/${playgroundExample.id}`}
              />
            </React.Fragment>
          );
        })}
      </ul>
    </MainPage>
  );
};
