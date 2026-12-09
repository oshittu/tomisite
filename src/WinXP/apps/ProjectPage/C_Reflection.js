import React from 'react';
import dogPic from 'assets/tomipics/cutefortis.jpg'; // or any project photo!

export default function Reflection() {
  return (
    <div>
      <h1>Reflection</h1>
      <p>
        Working on our Capstone project with Shine Therapy to build an
        affordable, gamified at-home physiotherapy system for children with
        crouch gait taught me that real engineering design happens long before
        any hardware gets built. At first, I felt frustrated by how slow the
        early planning stages felt and wanted to jump straight into technical
        prototyping. However, collaborating with our client and peers showed me
        that defining clear constraints is what prevents wasted effort.
        Narrowing our scope from full gait analysis to knee tracking during
        sit-to-stand and squat exercises, and separating our $2,500 prototype
        budget from a $150 consumer price target, gave our team a realistic
        direction we can actually execute.
      </p>
      <p>
        This experience reinforced that the most important attributes of an
        engineer are adaptability, user empathy, and clear communication across
        disciplines. As the only computer engineering student on a team with
        mechanical and electrical peers, translating clinical feedback from
        physiotherapists into concrete latency, precision, and usability specs
        meant listening closely rather than working in a silo.
      </p>
      <p>
        Designing for children aged 6 to 14 also deepened my understanding of a
        professional engineer’s responsibility to society. Because young
        patients bear the physical and privacy risks of an at-home
        rehabilitation tool, safety checks, fall mitigation, and data protection
        are real ethical duties rather than simple requirements, especially when
        building accessible tools for families without public therapy funding.
      </p>
      <p>
        One area I need to develop further is patience during ambiguous
        early-stage planning when technical execution feels slow. I plan to
        build this discipline by committing to structured design reviews, asking
        targeted questions early, and trusting requirement-driven milestones to
        guide better technical outcomes.
      </p>
    </div>
  );
}
