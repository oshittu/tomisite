import React from 'react';
import dogPic from 'assets/tomipics/cutefortis.jpg'; // or any project photo!

export default function BassAmp() {
  return (
    <div>
      <h1>I love Electrical Power Distribution & Planning</h1>
      <div className="side-by-side">
        <div>
          <p>
            <small>its better than tranmission and generation</small>
          </p>
          <p>
            I had the pleasure and privilege of spending 16 months supporting
            alllllll the people in the Okanagan/FBC Electrical service area by
            helping the Distribution Planning team conduct contingency analysis.
          </p>

          <h3>Brief Summary of my Contributions</h3>
          <div style={{ paddingLeft: '22px' }}>
            <li>Conducting load-flow simulations and analysis</li>
            <li>Contingency Planning; Organzing Operating Orders</li>
            <li>Distribution Rebuild Projects - Drafting Scopes & Estimates</li>
            <li>Conducting load-flow simulations and analysis</li>
          </div>
        </div>
        <div>
          <div
            className="image-card"
            style={{ marginBottom: '14px', width: '150px' }}
          >
            <img src={dogPic} alt="me with a cute customer" />
            <span>me with a valued customer</span>
          </div>
        </div>
      </div>

      <h2>My Contributions, Elaborated </h2>
      <div style={{ paddingLeft: '22px' }}>
        <h3>Contingency Planning</h3>
        <div style={{ paddingLeft: '22px' }}>
          <li>
            Organizing Operating Orders, which described procedures to be taken
            in different contigency cases (i.e. reliably getting power back to
            people in different areas, in the case of outage).
          </li>
        </div>

        <h3>Line Reconductoring and Pole Replacement Projects</h3>
        <div style={{ paddingLeft: '22px' }}>
          <li>
            <p>
              Certain lines had yet to meet the new conductor standard: Aluminum
              Conductor, Steel-Reinforced (ACSR). So we aimed to replace those
              old copper conductors with this the new standard. At the same
              time, some poles that might hold these new conductors would
              benefit from reassessment and upgrades. So (two birds one stone)
              these two projects were done [at the same time].
            </p>
            <li>
              I went on site visits with designers and linesmen to confirm the
              project scope (additionally document any discrepancies between our
              database and real-life)and assess poles/infrastructure of involved
              lines.
            </li>
            <li>
              Then I went back to the office and developed the scopes and
              estimates for these projects. That is, I documented the necessary
              infrastructure changes, (in accordance with Distribution
              standards, as assessed by the designers and linesmen), and
              estimated the cost of these projects, considering each specific
              necessary upgrade.
            </li>
          </li>
        </div>
      </div>
    </div>
  );
}
