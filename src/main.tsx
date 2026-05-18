// import React from "react";
// import ReactDOM from "react-dom/client";
// import { TimelineRoot } from "@editframe/react";
// import { Video } from "./Video";
// import "@editframe/elements/styles.css";

// const root = document.getElementById("root");
// if (!root) {
//   throw new Error("Root element not found");
// }

// ReactDOM.createRoot(root).render(<TimelineRoot id="root" component={Video} />);


// import React from "react";
// import ReactDOM from "react-dom/client";

// import MainComposition from "./compositions/MainComposition";

// ReactDOM.createRoot(document.getElementById("root")!).render(
//   <React.StrictMode>
//     <MainComposition />
//   </React.StrictMode>
// );


// import React from "react";
// import ReactDOM from "react-dom/client";

// import App from "./App";

// import "./styles.css";

// ReactDOM.createRoot(
//   document.getElementById("root")!
// ).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );


import React from "react";
import ReactDOM from "react-dom/client";

import { TimelineRoot } from "@editframe/react";

import VideoComposition from "./Video";

import "./styles.css";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>

    <div className="preview-shell">

      <div className="preview-scale">
        <TimelineRoot
          id="timeline-root"
          component={VideoComposition}
        />
      </div>

    </div>

  </React.StrictMode>
);