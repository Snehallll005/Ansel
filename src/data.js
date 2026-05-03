import { Users, Landmark, Megaphone, CheckSquare, CalendarDays, Award } from 'lucide-react';

export const electionSteps = [
  {
    id: 1,
    title: "Voter Registration",
    subtitle: "The Foundation of Democracy",
    icon: Users,
    color: "var(--accent-cyan)",
    colorRgb: "0, 240, 255",
    description: "Before casting a ballot, eligible citizens must register to vote. This step ensures that only qualified individuals participate and helps prevent fraud.",
    details: [
      {
        title: "Eligibility Check",
        desc: "Must be a citizen, meet age requirements, and fulfill residency criteria."
      },
      {
        title: "Registration Form",
        desc: "Completing necessary paperwork either online, by mail, or in person."
      },
      {
        title: "Deadlines",
        desc: "Each state/region has specific deadlines to register before an upcoming election."
      }
    ],
    animationType: "queue"
  },
  {
    id: 2,
    title: "Primary Elections & Caucuses",
    subtitle: "Choosing the Nominees",
    icon: Landmark,
    color: "var(--accent-pink)",
    colorRgb: "255, 0, 60",
    description: "Political parties select their official candidates. Voters choose who they want to represent their party in the general election.",
    details: [
      {
        title: "Primaries",
        desc: "State-level elections where party members vote for the best candidate that will represent them."
      },
      {
        title: "Caucuses",
        desc: "Local gatherings where voters openly decide which candidate to support."
      },
      {
        title: "Awarding Delegates",
        desc: "Candidates win delegates based on their performance, who then vote at the national convention."
      }
    ],
    animationType: "voting"
  },
  {
    id: 3,
    title: "National Conventions",
    subtitle: "Making it Official",
    icon: Award,
    color: "var(--accent-purple)",
    colorRgb: "176, 38, 255",
    description: "Parties hold national conventions to finalize their choice for president and vice president, and to adopt a unified party platform.",
    details: [
      {
        title: "Delegate Voting",
        desc: "Delegates won during primaries officially cast their votes."
      },
      {
        title: "VP Selection",
        desc: "The presidential nominee officially announces their running mate."
      },
      {
        title: "Party Platform",
        desc: "The party agrees on the core issues and policies they will run on."
      }
    ],
    animationType: "stage"
  },
  {
    id: 4,
    title: "General Campaigning",
    subtitle: "Winning the Public",
    icon: Megaphone,
    color: "var(--accent-yellow)",
    colorRgb: "252, 238, 10",
    description: "Candidates travel the country, hold rallies, participate in debates, and run advertisements to convince the general public to vote for them.",
    details: [
      {
        title: "Debates",
        desc: "Candidates face off to discuss policies and answer questions on national television."
      },
      {
        title: "Rallies & Tours",
        desc: "Candidates travel to key battleground states to energize supporters."
      },
      {
        title: "Advertising",
        desc: "Campaigns spend millions on TV, radio, and digital ads."
      }
    ],
    animationType: "speech"
  },
  {
    id: 5,
    title: "Election Day",
    subtitle: "The Voice of the People",
    icon: CheckSquare,
    color: "var(--accent-green)",
    colorRgb: "57, 255, 20",
    description: "The general public heads to the polls to cast their official ballots for the next leader. Millions of votes are cast in a single day.",
    details: [
      {
        title: "Polling Stations",
        desc: "Voters go to their designated local polling places."
      },
      {
        title: "Mail-in & Early Voting",
        desc: "Many voters cast their ballots ahead of Election Day via mail or early voting centers."
      },
      {
        title: "Exit Polls",
        desc: "Surveys taken as voters leave the polls to predict early results."
      }
    ],
    animationType: "voting"
  },
  {
    id: 6,
    title: "Electoral College & Inauguration",
    subtitle: "The Final Step",
    icon: CalendarDays,
    color: "var(--accent-cyan)",
    colorRgb: "0, 240, 255",
    description: "The popular vote determines which electors are sent to the Electoral College. These electors officially vote for the President, followed by the Inauguration.",
    details: [
      {
        title: "Electoral Votes",
        desc: "A candidate needs a majority of electoral votes (270 out of 538 in the US) to win."
      },
      {
        title: "Certification",
        desc: "Congress officially counts and certifies the electoral votes."
      },
      {
        title: "Inauguration Day",
        desc: "The newly elected candidate takes the oath of office and officially begins their term."
      }
    ],
    animationType: "stage"
  }
];
