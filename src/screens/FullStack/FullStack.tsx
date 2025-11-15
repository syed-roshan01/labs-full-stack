import React from "react";
import { Button } from "../../components/ui/button";

const verticalLines = [
  { left: "left-[45px]" },
  { left: "left-[103px]" },
  { left: "left-[163px]" },
  { left: "left-[223px]" },
  { left: "left-[283px]" },
  { left: "left-[343px]" },
  { left: "left-[403px]" },
  { left: "left-[463px]" },
  { left: "left-[523px]" },
  { left: "left-[583px]" },
  { left: "left-[643px]" },
  { left: "left-[703px]" },
  { left: "left-[763px]" },
  { left: "left-[823px]" },
  { left: "left-[883px]" },
  { left: "left-[943px]" },
  { left: "left-[1003px]" },
  { left: "left-[1063px]" },
  { left: "left-[1123px]" },
  { left: "left-[1183px]" },
  { left: "left-[1243px]" },
  { left: "left-[1303px]" },
  { left: "left-[1363px]" },
  { left: "left-[1423px]" },
];

const topLines = [
  { left: "left-[103px]", top: "top-[1552px]" },
  { left: "left-[163px]", top: "top-[1512px]" },
  { left: "left-[223px]", top: "top-[1546px]" },
  { left: "left-[283px]", top: "top-[1512px]" },
  { left: "left-[343px]", top: "top-[1544px]" },
  { left: "left-[403px]", top: "top-[1512px]" },
  { left: "left-[463px]", top: "top-[1541px]" },
  { left: "left-[523px]", top: "top-[1516px]" },
  { left: "left-[583px]", top: "top-[1543px]" },
  { left: "left-[643px]", top: "top-[1512px]" },
  { left: "left-[703px]", top: "top-[1530px]" },
  { left: "left-[763px]", top: "top-[1529px]" },
  { left: "left-[823px]", top: "top-[1512px]" },
  { left: "left-[883px]", top: "top-[1512px]" },
  { left: "left-[943px]", top: "top-[1545px]" },
  { left: "left-[1003px]", top: "top-[1512px]" },
  { left: "left-[1063px]", top: "top-[1512px]" },
  { left: "left-[1123px]", top: "top-[1544px]" },
  { left: "left-[1183px]", top: "top-[1513px]" },
  { left: "left-[1243px]", top: "top-[1513px]" },
  { left: "left-[1303px]", top: "top-[1525px]" },
  { left: "left-[1363px]", top: "top-[1513px]" },
  { left: "left-[1423px]", top: "top-[1566px]" },
];

const horizontalLines = [
  { top: "top-[1681px]" },
  { top: "top-[1741px]" },
  { top: "top-[1801px]" },
  { top: "top-[1861px]" },
  { top: "top-[1921px]" },
  { top: "top-[1981px]" },
  { top: "top-[2041px]" },
  { top: "top-[2101px]" },
  { top: "top-[2161px]" },
  { top: "top-[2221px]" },
  { top: "top-[2281px]" },
  { top: "top-[2341px]" },
  { top: "top-[2401px]" },
  { top: "top-[2450px]" },
];

const benefitCards = [
  {
    title: "Live projects experience",
    top: "top-[1332px]",
    left: "left-[54px]",
  },
  {
    title: "Industry Mentorship",
    top: "top-[1329px]",
    left: "left-[392px]",
  },
  {
    title: "Job Placement\nAssistance",
    top: "top-[1329px]",
    left: "left-[730px]",
  },
  {
    title: "Certification of\nCompletion",
    top: "top-[1327px]",
    left: "left-[1068px]",
  },
];

const mentorCards = [
  {
    name: "Person Name 1",
    destination: "Destination - Company",
    top: "top-[1936px]",
    left: "left-[150px]",
    rotation: "rotate-[-5.40deg]",
    nameTop: "top-[282px]",
    nameLeft: "left-[67px]",
  },
  {
    name: "Person Name 1",
    destination: "Destination - Company",
    top: "top-[1966px]",
    left: "left-[370px]",
    rotation: "rotate-[2.63deg]",
    nameTop: "top-[282px]",
    nameLeft: "left-[67px]",
  },
  {
    name: "Person Name 1",
    destination: "Destination - Company",
    top: "top-[1936px]",
    left: "left-[590px]",
    rotation: "rotate-[-2.94deg]",
    nameTop: "top-[282px]",
    nameLeft: "left-[67px]",
  },
  {
    name: "Person Name 1",
    destination: "Destination - Company",
    top: "top-[1966px]",
    left: "left-[810px]",
    rotation: "rotate-[1.17deg]",
    nameTop: "top-[282px]",
    nameLeft: "left-[67px]",
  },
  {
    name: "Person Name 1",
    destination: "Destination - Company",
    top: "top-[1941px]",
    left: "left-[1030px]",
    rotation: "rotate-[6.10deg]",
    nameTop: "top-[282px]",
    nameLeft: "left-[67px]",
  },
];

const mentorImages = [
  { top: "top-[1908px]", left: "left-[136px]" },
  { top: "top-[1908px]", left: "left-[420px]" },
  { top: "top-[1911px]", left: "left-[653px]" },
  { top: "top-[1914px]", left: "left-[872px]" },
  { top: "top-[1910px]", left: "left-[1082px]" },
];

const frontendSkills = [
  {
    name: "HTML5",
    logo: "/html-124-svgrepo-com-1.svg",
    color: "text-[#9c9c9cb2]",
  },
  {
    name: "CSS3",
    logo: "/css3-02-svgrepo-com-1.svg",
    color: "text-[#9c9c9ccc]",
  },
  {
    name: "Javascript",
    logo: "/javascript-svgrepo-com-1.svg",
    color: "text-[#9c9c9ce6]",
  },
  {
    name: "React.js",
    logo: "/react-logo-programming-svgrepo-com-1.svg",
    color: "text-[#bababae6]",
  },
  {
    name: "GitHub",
    logo: "/github-142-svgrepo-com-1.svg",
    color:
      "bg-[linear-gradient(90deg,rgba(156,156,156,0.7)_0%,rgba(241,240,240,0.7)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent]",
  },
];

const backendSkills = [
  {
    name: "Node.js",
    logo: "/node-solid-svgrepo-com-1.svg",
    color: "text-[#9c9c9cb2]",
  },
  {
    name: "Express.js",
    logo: "/express-svgrepo-com-1.svg",
    color: "text-[#9c9c9ccc]",
  },
  {
    name: "MongoDB",
    logo: "/mongodb-svgrepo-com-1.svg",
    color: "text-[#9c9c9ce6]",
  },
  {
    name: "Restful APIs",
    logo: "/api-svgrepo-com-1.svg",
    color: "text-[#bababae6]",
  },
  {
    name: "Git",
    logo: "/git-svgrepo-com-1.svg",
    color:
      "bg-[linear-gradient(97deg,rgba(156,156,156,0.7)_0%,rgba(245,244,244,0.7)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent]",
  },
];

const month1Skills = [
  {
    name: "HTML5",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-1.png",
    top: "top-[3517px]",
    left: "left-[1009px]",
    textTop: "top-10",
    textLeft: "left-[111px]",
  },
  {
    name: "CSS3",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-5.png",
    top: "top-[3634px]",
    left: "left-[1008px]",
    textTop: "top-[46px]",
    textLeft: "left-[123px]",
  },
  {
    name: "JavaScript",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-6.png",
    top: "top-[3757px]",
    left: "left-[1013px]",
    textTop: "top-[38px]",
    textLeft: "left-[88px]",
  },
  {
    name: "React.js",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-7.png",
    top: "top-[3878px]",
    left: "left-[1012px]",
    textTop: "top-[41px]",
    textLeft: "left-[102px]",
  },
  {
    name: "Responsive\nDesigns",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-6-1.png",
    top: "top-[4005px]",
    left: "left-[1013px]",
    textTop: "top-[29px]",
    textLeft: "left-[74px]",
    textAlign: "text-center",
  },
];

const month2Skills = [
  {
    name: "Node.js",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-1-1.png",
    top: "top-[4270px]",
    left: "left-[117px]",
    textTop: "top-10",
    textLeft: "left-[111px]",
  },
  {
    name: "React.js",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-5-1.png",
    top: "top-[4387px]",
    left: "left-[116px]",
    textTop: "top-[46px]",
    textLeft: "left-[106px]",
  },
  {
    name: "MongoDB",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-6-2.png",
    top: "top-[4510px]",
    left: "left-[121px]",
    textTop: "top-[38px]",
    textLeft: "left-[88px]",
  },
  {
    name: "Restful APIs",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-7-1.png",
    top: "top-[4631px]",
    left: "left-[120px]",
    textTop: "top-[41px]",
    textLeft: "left-[71px]",
  },
  {
    name: "Authentication",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-6-3.png",
    top: "top-[4758px]",
    left: "left-[121px]",
    textTop: "top-[38px]",
    textLeft: "left-[55px]",
  },
];

const month3Skills = [
  {
    name: "Full stack Application",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-1-2.png",
    top: "top-[5009px]",
    left: "left-[1009px]",
    textTop: "top-6",
    textLeft: "left-[59px]",
    width: "w-[201px]",
    textAlign: "text-center",
  },
  {
    name: "Code Review",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-5-2.png",
    top: "top-[5126px]",
    left: "left-[1008px]",
    textTop: "top-[46px]",
    textLeft: "left-[69px]",
  },
  {
    name: "Testing",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-6-4.png",
    top: "top-[5249px]",
    left: "left-[1013px]",
    textTop: "top-[38px]",
    textLeft: "left-[104px]",
  },
  {
    name: "Documentation",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-7-2.png",
    top: "top-[5370px]",
    left: "left-[1012px]",
    textTop: "top-[41px]",
    textLeft: "left-[57px]",
  },
  {
    name: "Deployment",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-6-5.png",
    top: "top-[5497px]",
    left: "left-[1013px]",
    textTop: "top-[38px]",
    textLeft: "left-[72px]",
  },
];

const month4Skills = [
  {
    name: "Real Projects",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-1-3.png",
    top: "top-[5760px]",
    left: "left-[116px]",
    textTop: "top-10",
    textLeft: "left-[72px]",
  },
  {
    name: "Team Collaboration",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-5-3.png",
    top: "top-[5877px]",
    left: "left-[115px]",
    textTop: "top-[25px]",
    textLeft: "left-[47px]",
    width: "w-[222px]",
    textAlign: "text-center",
  },
  {
    name: "Mentorship",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-6-6.png",
    top: "top-[6000px]",
    left: "left-[120px]",
    textTop: "top-[38px]",
    textLeft: "left-[75px]",
  },
  {
    name: "Industry\nExperience",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-7-3.png",
    top: "top-[6121px]",
    left: "left-[119px]",
    textTop: "top-[27px]",
    textLeft: "left-[76px]",
    textAlign: "text-center",
  },
  {
    name: "Career Growth",
    image:
      "/washi-tape-clipart-brown-stationery-collage-element-vector-set-6-7.png",
    top: "top-[6248px]",
    left: "left-[120px]",
    textTop: "top-[38px]",
    textLeft: "left-[57px]",
  },
];

const projectCards = [
  {
    top: "top-[7022px]",
    left: "left-0",
    buttonTop: "top-[7385px]",
    buttonLeft: "left-[247px]",
    nameTop: "top-[7405px]",
    nameLeft: "-left-4",
  },
  {
    top: "top-[7100px]",
    left: "left-[218px]",
    buttonTop: "top-[7461px]",
    buttonLeft: "left-[517px]",
    nameTop: "top-[7481px]",
    nameLeft: "left-[254px]",
  },
  {
    top: "top-[7022px]",
    left: "left-[calc(50.00%_-_203px)]",
    buttonTop: "top-[7382px]",
    buttonLeft: "left-[820px]",
    nameTop: "top-[7402px]",
    nameLeft: "left-[557px]",
  },
  {
    top: "top-[7100px]",
    left: "left-[800px]",
    buttonTop: "top-[7461px]",
    buttonLeft: "left-[1101px]",
    nameTop: "top-[7481px]",
    nameLeft: "left-[838px]",
  },
  {
    top: "top-[7022px]",
    left: "left-[1078px]",
    buttonTop: "top-[7385px]",
    buttonLeft: "left-[1368px]",
    nameTop: "top-[7405px]",
    nameLeft: "left-[1105px]",
  },
];

const careerBenefits = [
  { text: "Real Client Projects", top: "top-[8115px]" },
  { text: "1:1 Mentorship", top: "top-[8191px]" },
  { text: "Team Collaboration", top: "top-[8267px]" },
  { text: "Internship Certificate", top: "top-[8343px]" },
  { text: "Career Growth Opportunities", top: "top-[8419px]" },
];

const footerVerticalLines = Array.from({ length: 96 }, (_, i) => ({
  left: `left-[${3.5 + i * 15}px]`,
}));

const footerHorizontalLines = Array.from({ length: 43 }, (_, i) => ({
  top: `top-[${8811 + i * 15}px]`,
}));

const footerSections = [
  {
    title: "Programs",
    items: [
      "Corporate Training",
      "Placement Guidance",
      "Mentorship Program",
      "Webinars",
    ],
    left: "left-[443px]",
  },
  {
    title: "Support",
    items: ["Contact Us", "Help Center", "FAQ"],
    left: "left-[680px]",
  },
  {
    title: "Policy",
    items: [
      "Terms and Conditions",
      "Cancellation and Refund Policy",
      "Shipping and Delivery Policy",
      "Privacy Policy",
    ],
    left: "left-[900px]",
  },
  {
    title: "Quick Links",
    items: ["Home", "Apply Now"],
    left: "left-[1205px]",
  },
];

const socialIcons = [
  "/image-32.png",
  "/image-33.png",
  "/image-34.png",
  "/image-35.png",
  "/image-36.png",
];

const partnerLogos = [
  "/image-40.png",
  "/image-40-1.png",
  "/image-75.png",
  "/screenshot-2025-09-30-at-1-20-41-pm-3.png",
  "/screenshot-2025-09-30-at-1-20-41-pm-1.png",
  "/screenshot-2025-09-30-at-1-20-41-pm-2.png",
];

export const FullStack = (): JSX.Element => {
  return (
    <div className="bg-white overflow-hidden w-full min-w-[1440px] min-h-[9400px] relative">
      {projectCards.map((card, index) => (
        <React.Fragment key={`project-${index}`}>
          <img
            className={`absolute ${card.top} ${card.left} ${index === 2 ? "w-[406px]" : index === 0 || index === 4 ? "w-[362px]" : "w-[406px]"} h-[447px] rounded-[30px] border border-solid border-[#8e8e8e] object-cover`}
            alt="Rectangle"
            src="/rectangle-394.png"
          />
          <div
            className={`absolute ${card.nameTop} ${card.nameLeft} [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-black text-xl tracking-[0] leading-[normal] whitespace-nowrap`}
          >
            Project Name
          </div>
          <div
            className={`absolute ${card.buttonTop} ${card.buttonLeft} w-[81px] h-16 flex bg-[#3a3740] rounded-[15px] shadow-[0px_4px_4px_#00000040]`}
          >
            <img
              className="mt-2.5 w-[43px] h-[43px] ml-[19px] object-cover"
              alt="Right up"
              src="/right-up--1--1-4.png"
            />
          </div>
        </React.Fragment>
      ))}

      {verticalLines.map((line, index) => (
        <img
          key={`vline-${index}`}
          className={`absolute top-[1594px] ${line.left} w-px h-[1024px] object-cover`}
          alt="Line"
          src="/line-97.svg"
        />
      ))}

      {topLines.map((line, index) => (
        <img
          key={`topline-${index}`}
          className={`absolute ${line.top} ${line.left} w-px h-[100px] object-cover`}
          alt="Line"
          src="/line-133.svg"
        />
      ))}

      {horizontalLines.map((line, index) => (
        <img
          key={`hline-${index}`}
          className={`absolute ${line.top} ${index < 8 ? "left-4" : "left-[15px]"} ${index < 8 ? "w-[1424px]" : index === 13 ? "w-[1426px]" : "w-[1425px]"} h-px object-cover`}
          alt="Line"
          src="/line-94.svg"
        />
      ))}

      <img
        className="absolute top-0 left-0 w-[1024px] h-px object-cover"
        alt="Line"
        src="/line-97.svg"
      />

      <img
        className="absolute top-0 left-0 w-[100px] h-px object-cover"
        alt="Line"
        src="/line-133.svg"
      />

      <img
        className="absolute top-0 left-0 w-[100px] h-px object-cover"
        alt="Line"
        src="/line-133.svg"
      />

      <div className="absolute top-0 left-0 w-[1440px] h-[1051px] bg-[#f9fbfc]" />

      <div className="absolute top-[487px] left-[1604px] w-[313px] h-[52px] rounded-[10px] border border-solid border-[#8f8f8f]" />

      <div className="absolute top-[1185px] left-[calc(50.00%_-_662px)] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px] whitespace-nowrap">
        Why Choose this internship ?
      </div>

      <div className="absolute top-[1114px] left-[calc(50.00%_-_662px)] w-[270px] h-[41px] flex">
        <div className="w-[272px] h-[41px] relative">
          <div className="absolute top-0 left-0 w-[270px] h-[41px] bg-[#ffffff33] rounded-[20px] shadow-[0px_4px_4px_#00000040,inset_0px_4px_4px_#c3c3c340]" />
          <div className="absolute top-3 left-[73px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap">
            Internship Benefits
          </div>
        </div>
      </div>

      <div className="absolute top-[1719px] left-[calc(50.00%_-_662px)] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px] whitespace-nowrap">
        our mentors &amp; industry partners
      </div>

      <div className="absolute top-[1648px] left-[calc(50.00%_-_662px)] w-[270px] h-[41px] flex">
        <div className="w-[272px] h-[41px] relative">
          <div className="absolute top-0 left-0 w-[270px] h-[41px] bg-[#ffffff33] rounded-[20px] shadow-[0px_4px_4px_#00000040,inset_0px_4px_4px_#c3c3c340]" />
          <div className="absolute top-3 left-[65px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap">
            Placement Support
          </div>
        </div>
      </div>

      <img
        className="absolute top-[1130px] left-[698px] w-[76px] h-[76px] object-cover"
        alt="Sparkle"
        src="/sparkle--2--2.png"
      />

      <img
        className="absolute top-[1237px] left-[426px] w-[166px] h-2"
        alt="Vector"
        src="/vector-83.svg"
      />

      <img
        className="absolute top-[1238px] left-[505px] w-[166px] h-[13px]"
        alt="Vector"
        src="/vector-84.svg"
      />

      {benefitCards.map((card, index) => (
        <div
          key={`benefit-${index}`}
          className={`absolute ${card.top} ${card.left} w-[325px] h-[142px]`}
        >
          <div className="absolute top-0 left-0 w-[323px] h-[142px] bg-white rounded-[20px] border-2 border-dashed border-[#656565]" />
          <div
            className="absolute top-7 left-[118px] w-[183px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#3a3740] text-2xl tracking-[0] leading-10"
            style={{ whiteSpace: "pre-line" }}
          >
            {card.title}
          </div>
          <div className="absolute top-10 left-[23px] w-[59px] h-14 bg-[#ecfdf3] rounded-[29.5px/28px]" />
          <img
            className="absolute top-[45px] left-[30px] w-[46px] h-[46px] object-cover"
            alt="Image"
            src="/image-97-5.png"
          />
        </div>
      ))}

      <img
        className="top-[1172px] left-[756px] w-[178px] h-[178px] absolute object-cover"
        alt="Right arrow"
        src="/right-arrow--2--8.png"
      />

      <div className="absolute top-[419px] left-[calc(50.00%_-_382px)] w-[765px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#4a484a] text-xl text-center tracking-[0] leading-[30px]">
        Master both frontend and backend development with modern technologies
        like React, Node.js, MongoDB, and AI integration.
      </div>

      <div className="absolute top-[493px] left-[calc(50.00%_-_216px)] w-[458px] h-[41px] flex">
        <img
          className="mt-[11px] w-5 h-5 object-cover"
          alt="Image"
          src="/image-92.png"
        />
        <div
          className="w-[
65px] h-10 ml-3 [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-10 whitespace-nowrap"
        >
          4 months
        </div>
        <img
          className="mt-[11px] w-5 h-5 ml-[47px] object-cover"
          alt="Image"
          src="/image-93.png"
        />
        <div className="mt-px w-[68px] h-10 ml-2 [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-10 whitespace-nowrap">
          Advanced
        </div>
        <img
          className="mt-2.5 w-5 h-5 ml-[49px] object-cover"
          alt="Image"
          src="/image-94.png"
        />
        <div className="w-[135px] h-10 ml-2 [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-10 whitespace-nowrap">
          95% Placement rate
        </div>
      </div>

      <div className="absolute top-[266px] left-[calc(50.00%_-_324px)] w-[694px] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#191819] text-[46px] text-center tracking-[0] leading-[75px]">
        Full Stack Development using AI Intern
      </div>

      <img
        className="absolute top-0.5 left-0 w-[234px] h-[669px]"
        alt="Vector"
        src="/vector-101.svg"
      />

      <div className="absolute top-[431px] left-[223px] w-5 h-5 bg-[#b0d1fe] rounded-[10px]" />

      <img
        className="top-[335px] left-[175px] absolute w-[116px] h-[116px] object-cover"
        alt="Arrows"
        src="/arrows-5.png"
      />

      <img
        className="absolute top-0 left-[1206px] w-[234px] h-[669px]"
        alt="Vector"
        src="/vector-109.svg"
      />

      <div className="absolute top-[432px] left-[1197px] w-5 h-5 bg-[#b0d1fe] rounded-[10px] rotate-180" />

      <img
        className="top-[436px] left-[1149px] absolute w-[116px] h-[116px] object-cover"
        alt="Arrows"
        src="/arrows-5.png"
      />

      <img
        className="top-[783px] left-[937px] absolute w-[116px] h-[116px] object-cover"
        alt="Arrows"
        src="/arrows-5.png"
      />

      <img
        className="top-[783px] left-[385px] absolute w-[116px] h-[116px] object-cover"
        alt="Arrows"
        src="/arrows-5.png"
      />

      <img
        className="absolute top-[595px] left-0 w-[371px] h-[456px]"
        alt="Vector"
        src="/vector-102-1.svg"
      />

      <div className="absolute top-[713px] left-[131px] w-[114px] h-[102px] flex bg-white rounded-[15px] border border-solid border-[#c9c9c9]">
        <div className="mt-[11px] w-[50px] h-[85px] ml-[33px] relative">
          <img
            className="absolute top-0 left-0 w-12 h-12 object-cover"
            alt="Image"
            src="/image-104.png"
          />
          <div className="absolute top-[45px] left-[5px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-10 whitespace-nowrap">
            HTML
          </div>
        </div>
      </div>

      <div className="absolute top-[883px] left-[37px] w-[114px] h-[102px] flex bg-white rounded-[15px] border border-solid border-[#c9c9c9]">
        <div className="mt-[11px] w-[54px] ml-[31px] h-[85px] relative">
          <img
            className="top-0 left-0.5 absolute w-12 h-12 object-cover"
            alt="Image"
            src="/image-104-1.png"
          />
          <div className="absolute top-[45px] left-0 [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-10 whitespace-nowrap">
            React.js
          </div>
        </div>
      </div>

      <div className="absolute top-[713px] left-[315px] w-[114px] h-[102px] bg-white rounded-[15px] border border-solid border-[#c9c9c9]" />

      <img
        className="absolute top-[731px] left-[353px] w-[37px] h-[37px] object-cover"
        alt="Image"
        src="/image-105.png"
      />

      <div className="absolute top-[769px] left-[357px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-10 whitespace-nowrap">
        CSS
      </div>

      <div className="absolute top-[848px] left-[223px] w-[114px] h-[102px] bg-white rounded-[15px] border border-solid border-[#c9c9c9]" />

      <img
        className="absolute top-[868px] left-[261px] w-[37px] h-[37px] object-cover"
        alt="Image"
        src="/image-106.png"
      />

      <div className="absolute top-[905px] left-[245px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-10 whitespace-nowrap">
        JavaScript
      </div>

      <img
        className="absolute top-[765px] left-[245px] w-[70px] h-px object-cover"
        alt="Line"
        src="/line-1040-1.svg"
      />

      <img
        className="absolute top-[815px] left-[175px] w-12 h-[62px]"
        alt="Vector"
        src="/vector-104.svg"
      />

      <img
        className="absolute top-[798px] left-[68px] w-[63px] h-[88px]"
        alt="Vector"
        src="/vector-105.svg"
      />

      <img
        className="absolute top-[950px] left-36 w-[142px] h-[29px]"
        alt="Vector"
        src="/vector-106.svg"
      />

      <div className="absolute top-[883px] left-[1287px] w-[114px] h-[102px] flex bg-white rounded-[15px] border border-solid border-[#c9c9c9] rotate-180">
        <div className="mt-1.5 w-[103px] ml-1.5 h-[85px] relative">
          <img
            className="top-0 left-[26px] absolute w-12 h-12 object-cover"
            alt="Image"
            src="/image-104-2.png"
          />
          <div className="absolute top-[45px] left-0 rotate-180 [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-10 whitespace-nowrap">
            Authentication
          </div>
        </div>
      </div>

      <img
        className="absolute top-[798px] left-[1307px] w-[63px] h-[88px]"
        alt="Vector"
        src="/vector-107.svg"
      />

      <img
        className="absolute top-[950px] left-[1152px] w-[142px] h-[29px]"
        alt="Vector"
        src="/vector-108.svg"
      />

      <img
        className="absolute top-[815px] left-[337px] w-12 h-[62px]"
        alt="Vector"
        src="/vector-103-1.svg"
      />

      <img
        className="absolute top-[595px] left-[1068px] w-[371px] h-[456px]"
        alt="Vector"
        src="/vector-102.svg"
      />

      <div className="absolute top-[713px] left-[1194px] w-[114px] h-[102px] flex bg-white rounded-[15px] border border-solid border-[#c9c9c9] rotate-180">
        <div className="mt-1.5 w-[67px] ml-[23px] rotate-180 h-[85px] relative">
          <img
            className="top-[37px] left-2.5 -rotate-180 absolute w-12 h-12 object-cover"
            alt="Image"
            src="/image-104-3.png"
          />
          <div className="absolute top-0 left-0 [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-10 whitespace-nowrap">
            Express.js
          </div>
        </div>
      </div>

      <div className="absolute top-[713px] left-[1010px] w-[116px] h-[102px] rotate-180">
        <div className="absolute top-0 left-0 w-[114px] h-[102px] bg-white rounded-[15px] border border-solid border-[#c9c9c9]" />
        <img
          className="absolute top-[47px] left-[38px] w-[37px] h-[37px] -rotate-180 object-cover"
          alt="Image"
          src="/image-105-1.png"
        />
        <div className="absolute top-1.5 left-8 rotate-180 [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-10 whitespace-nowrap">
          Node.js
        </div>
      </div>

      <div className="absolute top-[848px] left-[1102px] w-[116px] h-[102px] rotate-180">
        <div className="absolute top-0 left-0 w-[114px] h-[102px] bg-white rounded-[15px] border border-solid border-[#c9c9c9]" />
        <img
          className="absolute top-[45px] left-[39px] w-[37px] h-[37px] -rotate-180 object-cover"
          alt="Image"
          src="/image-106-1.png"
        />
        <div className="absolute top-[5px] left-[23px] rotate-180 [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-10 whitespace-nowrap">
          MongoDB
        </div>
      </div>

      <img
        className="absolute top-[765px] left-[1124px] w-[70px] h-px object-cover"
        alt="Line"
        src="/line-1040.svg"
      />

      <img
        className="absolute top-[815px] left-[1216px] w-12 h-[62px]"
        alt="Vector"
        src="/vector-103-1.svg"
      />

      <img
        className="absolute top-[815px] left-[1054px] w-12 h-[62px]"
        alt="Vector"
        src="/vector-104.svg"
      />

      <div className="absolute top-[569px] left-[110px] w-[219px] h-[53px] bg-white rounded-[30px] border-2 border-solid border-[#dadffb]" />

      <div className="absolute top-[576px] left-[170px] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-[#a1a1a1] text-xl tracking-[0] leading-10 whitespace-nowrap">
        FRONTEND
      </div>

      <div className="absolute top-[570px] left-[1122px] w-[219px] h-[53px] bg-white rounded-[30px] border-2 border-solid border-[#dadffb]" />

      <div className="absolute top-[577px] left-[1186px] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-[#a1a1a1] text-xl tracking-[0] leading-10 whitespace-nowrap">
        BACKEND
      </div>

      <nav className="absolute top-12 left-11 w-[1357px] h-[101px] flex bg-white rounded-[50px] shadow-[0px_4px_4px_#64646440,inset_0px_4px_4px_#7e7e7e40]">
        <div className="mt-[23px] w-[1085px] ml-[247px] relative flex">
          <div className="mt-4 w-[361px] flex gap-[70px]">
            <Button variant="ghost" className="h-auto p-0 hover:bg-transparent">
              <div className="w-[51px] h-[22px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#191819] text-lg tracking-[0] leading-[normal]">
                Home
              </div>
            </Button>
            <Button variant="ghost" className="h-auto p-0 hover:bg-transparent">
              <div className="w-[73px] h-[22px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#191819] text-lg tracking-[0] leading-[normal]">
                About us
              </div>
            </Button>
            <Button variant="ghost" className="h-auto p-0 hover:bg-transparent">
              <div className="w-[91px] h-[22px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#191819] text-lg tracking-[0] leading-[normal]">
                Contact Us
              </div>
            </Button>
          </div>
          <Button className="w-[149px] ml-[267px] h-auto p-0 gap-[25px] rounded-[30px] bg-[linear-gradient(90deg,rgba(215,65,165,1)_0%,rgba(236,84,134,1)_100%)] overflow-hidden hover:opacity-90">
            <img
              className="w-[60px] h-[53px] ml-[-55px]"
              alt="Rectangle"
              src="/rectangle-365.svg"
            />
            <div className="mt-4 w-[90px] h-[22px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-white text-lg tracking-[0] leading-[normal]">
              Apply Now
            </div>
          </Button>
          <Button className="w-[149px] ml-[5px] h-auto p-0 gap-2.5 rounded-[30px] bg-[linear-gradient(92deg,rgba(52,148,224,1)_0%,rgba(14,180,232,1)_100%)] overflow-hidden hover:opacity-90">
            <img
              className="w-[60px] h-[53px] ml-[-54px]"
              alt="Rectangle"
              src="/rectangle-366.svg"
            />
            <div className="mt-4 w-[117px] h-[22px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-white text-lg tracking-[0] leading-[normal]">
              Student Portal
            </div>
          </Button>
          <Button
            variant="outline"
            className="w-[149px] h-[53px] ml-[5px] p-0 rounded-[30px] border-[none] overflow-hidden before:content-[''] before:absolute before:inset-0 before:p-0.5 before:rounded-[30px] before:[background:linear-gradient(92deg,rgba(52,147,224,1)_0%,rgba(13,180,232,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none hover:bg-transparent"
          >
            <div className="mt-4 w-[99px] h-[22px] ml-[25px] bg-[linear-gradient(90deg,rgba(58,140,222,1)_0%,rgba(11,182,231,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-transparent text-lg tracking-[0] leading-[normal]">
              for Colleges
            </div>
          </Button>
        </div>
      </nav>

      <div className="absolute top-[706px] left-[calc(50.00%_-_241px)] w-[482px] h-[259px] bg-[#f6faff] rounded-[50px] border-2 border-dashed border-[#dadffb]" />

      <img
        className="absolute top-[839px] left-[482px] w-[167px] h-px object-cover"
        alt="Vector"
        src="/vector-110.svg"
      />

      <img
        className="absolute top-[840px] left-[790px] w-[170px] h-px object-cover"
        alt="Vector"
        src="/vector-113.svg"
      />

      <img
        className="absolute top-[706px] left-[50.00%] w-px h-[63px] object-cover"
        alt="Vector"
        src="/vector-111.svg"
      />

      <img
        className="absolute top-[910px] left-[50.00%] w-px h-[54px] object-cover"
        alt="Vector"
        src="/vector-111.svg"
      />

      <img
        className="absolute top-[964px] left-[calc(50.00%_-_1px)] w-0.5 h-[87px]"
        alt="Vector"
        src="/vector-114.svg"
      />

      <img
        className="absolute top-[764px] left-[644px] w-[151px] h-[151px] object-cover"
        alt="Image"
        src="/image-107.png"
      />

      <div className="absolute top-[760px] left-[640px] w-40 h-40 rounded-[80px] border border-solid border-[#e8e8e8]" />

      <div className="absolute top-[750px] left-[630px] w-[180px] h-[180px] rounded-[90px] border border-solid border-[#f3f3f3]" />

      <img
        className="top-[935px] left-[662px] absolute w-[116px] h-[116px] object-cover"
        alt="Arrows"
        src="/arrows-5.png"
      />

      <img
        className="absolute top-[1662px] left-[820px] w-[76px] h-[76px] object-cover"
        alt="Sparkle"
        src="/sparkle--1--4.png"
      />

      <img
        className="absolute top-[1775px] left-[540px] w-[183px] h-1"
        alt="Vector"
        src="/vector-20.svg"
      />

      <img
        className="absolute top-[1781px] left-[570px] w-[131px] h-[7px]"
        alt="Vector"
        src="/vector-21.svg"
      />

      {mentorCards.map((mentor, index) => (
        <div
          key={`mentor-card-${index}`}
          className={`absolute ${mentor.top} ${mentor.left} w-[271px] h-[371px]`}
        >
          <img
            className="absolute top-0.5 left-0.5 w-[266px] h-[366px] rounded-[30px] border border-solid border-[#7e7e7e] object-cover"
            alt="Rectangle"
            src="/rectangle-394.png"
          />
          <div
            className={`absolute ${mentor.nameTop} ${mentor.nameLeft} w-[190px] h-[55px] ${mentor.rotation}`}
          >
            <div className="absolute top-0 left-[calc(50.00%_-_95px)] w-[186px] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-[#191819] text-[22px] tracking-[0] leading-[30px]">
              {mentor.name}
            </div>
            <div className="absolute top-[25px] left-[calc(50.00%_-_95px)] w-[186px] [font-family:'Museo_Sans_Rounded-300',Helvetica] font-normal text-[#191819] text-[15px] tracking-[0] leading-[30px]">
              {mentor.destination}
            </div>
          </div>
        </div>
      ))}

      <img
        className="absolute top-[2314px] left-[153px] w-[110px] h-[110px]"
        alt="Vector"
        src="/vector-116.svg"
      />

      <img
        className="absolute top-[1774px] left-[993px] w-[130px] h-[106px]"
        alt="Vector"
        src="/vector-115.svg"
      />

      <img
        className="absolute top-[1942px] left-[105px] w-[35px] h-1.5"
        alt="Vector"
        src="/vector-117.svg"
      />

      <img
        className="absolute top-[1888px] left-[105px] w-[45px] h-12"
        alt="Vector"
        src="/vector-118.svg"
      />

      <img
        className="absolute top-[1898px] left-[147px] w-[11px] h-6"
        alt="Vector"
        src="/vector-119.svg"
      />

      <img
        className="absolute top-[1909px] left-[163px] w-1 h-[13px]"
        alt="Vector"
        src="/vector-120.svg"
      />

      <img
        className="absolute top-[2255px] left-[1229px] w-[46px] h-[30px]"
        alt="Vector"
        src="/vector-121.svg"
      />

      <img
        className="absolute top-[2272px] left-[1223px] w-[55px] h-[25px]"
        alt="Vector"
        src="/vector-122.svg"
      />

      <div className="absolute top-[1881px] left-[397px] w-[46px] h-[53px] rotate-[-20.22deg]">
        <img
          className="top-2.5 left-2 w-[27px] h-[37px] absolute rotate-[20.22deg]"
          alt="Polygon"
          src="/polygon-1.svg"
        />
        <img
          className="top-px left-0.5 w-[45px] h-[47px] absolute rotate-[20.22deg]"
          alt="Polygon"
          src="/polygon-2-1.svg"
        />
      </div>

      <div className="absolute top-[2144px] left-[1248px] w-[46px] h-[53px] rotate-[-6.23deg]">
        <img
          className="absolute top-2 left-1 w-[29px] h-9 rotate-[6.23deg]"
          alt="Polygon"
          src="/polygon-1-1.svg"
        />
        <img
          className="absolute top-0 left-[3px] w-[43px] h-12 rotate-[6.23deg]"
          alt="Polygon"
          src="/polygon-2.svg"
        />
      </div>

      <div className="absolute top-[2507px] left-[calc(50.00%_-_662px)] w-[270px] h-[41px] flex">
        <div className="w-[272px] h-[41px] relative">
          <div className="absolute top-0 left-0 w-[270px] h-[41px] bg-[#ffffff33] rounded-[20px] shadow-[0px_4px_4px_#00000040,inset_0px_4px_4px_#c3c3c340]" />
          <div className="absolute top-3 left-[116px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap">
            Skills
          </div>
        </div>
      </div>

      <div className="absolute top-[2578px] left-[calc(50.00%_-_662px)] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px] whitespace-nowrap">
        Skills you&apos;ll apply
      </div>

      <div className="absolute top-[3219px] left-[calc(50.00%_-_662px)] w-[270px] h-[41px] flex">
        <div className="w-[272px] h-[41px] relative">
          <div className="absolute top-0 left-0 w-[270px] h-[41px] bg-[#ffffff33] rounded-[20px] shadow-[0px_4px_4px_#00000040,inset_0px_4px_4px_#c3c3c340]" />
          <div className="absolute top-3 left-[76px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap">
            Internship Details
          </div>
        </div>
      </div>

      <img
        className="absolute top-[2513px] left-[454px] w-[74px] h-[74px] object-cover"
        alt="Sparkle"
        src="/sparkle--2--2.png"
      />

      <img
        className="absolute top-[2626px] left-[282px] w-[159px] h-[11px]"
        alt="Vector"
        src="/vector-34.svg"
      />

      <img
        className="absolute top-[2632px] left-[341px] w-[137px] h-2.5"
        alt="Vector"
        src="/vector-35.svg"
      />

      <div className="absolute top-[821px] left-[511px] w-[110px] h-[38px] bg-white rounded-[30px] border-2 border-solid border-[#dadffb]" />

      <div className="absolute top-[821px] left-[827px] w-[110px] h-[38px] bg-white rounded-[30px] border-2 border-solid border-[#dadffb]" />

      <div className="absolute top-[820px] left-[547px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-10 whitespace-nowrap">
        HTTP
      </div>

      <div className="absolute top-[821px] left-[862px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-10 whitespace-nowrap">
        JSON
      </div>

      <div className="absolute top-[3290px] left-[calc(50.00%_-_662px)] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px]">
        Work like a intern,
        <br />
        grow like a professional
      </div>

      <img
        className="absolute top-[3244px] left-[443px] w-[87px] h-[87px] object-cover"
        alt="Internship"
        src="/internship-1.png"
      />

      <img
        className="absolute top-[3420px] left-[316px] w-[276px] h-[5px]"
        alt="Vector"
        src="/vector-123.svg"
      />

      <img
        className="absolute top-[3427px] left-[459px] w-[172px] h-[3px]"
        alt="Vector"
        src="/vector-124.svg"
      />

      <div className="absolute top-[3474px] left-[58px] w-[1329px] h-[685px] bg-white rounded-[30px] border-2 border-dashed border-[#6f6f6f]" />

      <div
        className="absolute top-[3487px] left-[75px] w-[430px] h-[270px] bg-[#ffffff47] rounded-[15px] border border-soli
d border-[#7e7e7e]"
      />

      <div className="absolute top-[3487px] left-[521px] w-[430px] h-[270px] bg-white rounded-[15px] border border-solid border-[#7e7e7e]" />

      <div className="absolute top-[3487px] left-[966px] w-[409px] h-[658px] bg-white rounded-[15px] border border-solid border-[#7e7e7e]" />

      <img
        className="absolute top-[3772px] left-[75px] w-[876px] h-[373px] rounded-[15px] border border-solid border-[#7e7e7e] object-cover"
        alt="Rectangle"
        src="/rectangle-401.png"
      />

      <div className="absolute top-[3572px] left-[calc(50.00%_-_673px)] w-[489px] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[35px] text-center tracking-[0] leading-[50px]">
        Month 1:
        <br />
        Frontend Development
      </div>

      <img
        className="absolute top-[3487px] left-[988px] w-0.5 h-[658px]"
        alt="Line"
        src="/line-1043.svg"
      />

      {Array.from({ length: 23 }).map((_, index) => (
        <img
          key={`month1-hline-${index}`}
          className={`absolute top-[${3514 + index * 30}px] left-[966px] w-[409px] h-0.5`}
          alt="Line"
          src="/line-1054.svg"
        />
      ))}

      {Array.from({ length: 13 }).map((_, index) => (
        <img
          key={`month1-vline-${index}`}
          className={`absolute top-[3487px] left-[${988 + index * 30}px] w-0.5 h-[658px]`}
          alt="Line"
          src="/line-1043.svg"
        />
      ))}

      <img
        className="absolute top-[3487px] left-[543px] w-0.5 h-[269px]"
        alt="Line"
        src="/line-1076.svg"
      />

      {Array.from({ length: 9 }).map((_, index) => (
        <img
          key={`month1-mid-hline-${index}`}
          className={`absolute top-[${3515 + index * 30}px] left-[521px] w-[430px] h-0.5`}
          alt="Line"
          src="/line-1054.svg"
        />
      ))}

      {Array.from({ length: 14 }).map((_, index) => (
        <img
          key={`month1-mid-vline-${index}`}
          className={`absolute top-[3487px] left-[${543 + index * 30}px] w-0.5 h-[269px]`}
          alt="Line"
          src="/line-1076.svg"
        />
      ))}

      <img
        className="top-[3512px] left-[317px] w-[69px] h-[69px] absolute object-cover"
        alt="Drawing compass"
        src="/drawing-compass-4.png"
      />

      <div className="absolute top-[3525px] left-[calc(50.00%_-_175px)] w-[386px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
        Frontend development brings designs to life and makes websites fun to
        explore.
        <br /> It&apos;s where creativity meets technology to craft smooth,
        interactive experiences.
        <br /> From layouts to animations, it&apos;s all about making users say
        — &quot;Wow, this looks amazing!&quot;
      </div>

      <img
        className="absolute top-[3700px] left-[723px] w-[186px] h-0.5"
        alt="Vector"
        src="/vector-125.svg"
      />

      <img
        className="absolute top-[3608px] left-[635px] w-[218px] h-1"
        alt="Vector"
        src="/vector-126.svg"
      />

      <img
        className="absolute top-[3551px] left-[803px] w-[88px] h-0.5"
        alt="Vector"
        src="/vector-127.svg"
      />

      <img
        className="absolute top-[3497px] left-[908px] w-[30px] h-[26px]"
        alt="Group"
        src="/group-149.png"
      />

      {month1Skills.map((skill, index) => (
        <div
          key={`month1-skill-${index}`}
          className={`absolute ${skill.top} ${skill.left} w-[319px] h-[109px]`}
        >
          <img
            className="absolute top-0 -left-1 w-[325px] h-[117px]"
            alt="Washi tape clipart"
            src={skill.image}
          />
          <div
            className={`absolute ${skill.textTop} ${skill.textLeft} ${skill.width || ""} [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-[#3a3740] text-3xl tracking-[0] leading-[30px] ${skill.textAlign || "whitespace-nowrap"}`}
          >
            {skill.name}
          </div>
        </div>
      ))}

      <div className="absolute top-[4221px] left-[58px] w-[1329px] h-[685px] bg-white rounded-[30px] border-2 border-dashed border-[#6f6f6f]" />

      <img
        className="absolute top-[4519px] left-[496px] w-[876px] h-[373px] rounded-[15px] border border-solid border-[#7e7e7e] object-cover"
        alt="Rectangle"
        src="/rectangle-408.png"
      />

      <img
        className="absolute top-[4071px] left-[1288px] w-[99px] h-[99px] object-cover"
        alt="Protractor"
        src="/protractor-1.png"
      />

      <img
        className="absolute top-[4165px] left-[1373px] w-0.5 h-[94px]"
        alt="Vector"
        src="/vector-131.svg"
      />

      <img
        className="absolute top-[4254px] left-[1368px] w-2 h-2.5"
        alt="Vector"
        src="/vector-132.svg"
      />

      <img
        className="absolute top-[4256px] left-[1374px] w-[7px] h-[7px]"
        alt="Vector"
        src="/vector-133.svg"
      />

      <img
        className="absolute top-[4140px] left-[1293px] w-[13px] h-[13px]"
        alt="Vector"
        src="/vector-134.svg"
      />

      <div className="absolute top-[4235px] left-[72px] w-[409px] h-[658px] bg-white rounded-[15px] border border-solid border-[#7e7e7e]" />

      <img
        className="absolute top-[4235px] left-[94px] w-0.5 h-[658px]"
        alt="Line"
        src="/line-1043.svg"
      />

      {Array.from({ length: 23 }).map((_, index) => (
        <img
          key={`month2-left-hline-${index}`}
          className={`absolute top-[${4263 + index * 30}px] left-[72px] w-[409px] h-0.5`}
          alt="Line"
          src="/line-1054.svg"
        />
      ))}

      {Array.from({ length: 13 }).map((_, index) => (
        <img
          key={`month2-left-vline-${index}`}
          className={`absolute top-[4235px] left-[${94 + index * 30}px] w-0.5 h-[658px]`}
          alt="Line"
          src="/line-1043.svg"
        />
      ))}

      <div className="absolute top-[4235px] left-[940px] w-[430px] h-[270px] bg-[#ffffff47] rounded-[15px] border border-solid border-[#7e7e7e]" />

      <div className="absolute top-[4320px] left-[calc(50.00%_+_192px)] w-[489px] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[35px] text-center tracking-[0] leading-[50px]">
        Month 2:
        <br />
        Backend Development
      </div>

      <img
        className="top-[4262px] left-[1171px] w-[66px] h-[66px] absolute object-cover"
        alt="Drawing compass"
        src="/drawing-compass-4.png"
      />

      <div className="absolute top-[4235px] left-[496px] w-[430px] h-[270px] bg-white rounded-[15px] border border-solid border-[#7e7e7e]" />

      <img
        className="absolute top-[4235px] left-[518px] w-0.5 h-[269px]"
        alt="Line"
        src="/line-1076.svg"
      />

      {Array.from({ length: 9 }).map((_, index) => (
        <img
          key={`month2-mid-hline-${index}`}
          className={`absolute top-[${4263 + index * 30}px] left-[496px] w-[430px] h-0.5`}
          alt="Line"
          src="/line-1054.svg"
        />
      ))}

      {Array.from({ length: 14 }).map((_, index) => (
        <img
          key={`month2-mid-vline-${index}`}
          className={`absolute top-[4235px] left-[${518 + index * 30}px] w-0.5 h-[269px]`}
          alt="Line"
          src="/line-1076.svg"
        />
      ))}

      <div className="absolute top-[4273px] left-[calc(50.00%_-_200px)] w-[386px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
        Backend development is the hidden hero that makes everything work behind
        the scenes.
        <br /> It handles data, logic, and connections — turning clicks into
        real actions.
        <br /> You don&apos;t see it, but without it, the internet would just be
        pretty pictures doing nothing!
      </div>

      <img
        className="absolute top-[4447px] left-[689px] w-[186px] h-0.5"
        alt="Vector"
        src="/vector-125.svg"
      />

      <img
        className="absolute top-[4356px] left-[610px] w-[218px] h-1"
        alt="Vector"
        src="/vector-126.svg"
      />

      <img
        className="absolute top-[4297px] left-[757px] w-[88px] h-0.5"
        alt="Vector"
        src="/vector-127.svg"
      />

      <img
        className="absolute top-[4245px] left-[883px] w-[30px] h-[26px]"
        alt="Group"
        src="/group-390.png"
      />

      {month2Skills.map((skill, index) => (
        <div
          key={`month2-skill-${index}`}
          className={`absolute ${skill.top} ${skill.left} w-[319px] h-[109px]`}
        >
          <img
            className="absolute top-0 -left-1 w-[325px] h-[117px]"
            alt="Washi tape clipart"
            src={skill.image}
          />
          <div
            className={`absolute ${skill.textTop} ${skill.textLeft} text-[#3a3740] leading-[30px] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-3xl tracking-[0] whitespace-nowrap`}
          >
            {skill.name}
          </div>
        </div>
      ))}

      <img
        className="top-[3525px] absolute left-[374px] w-[74px] h-[74px] object-cover"
        alt="Curve arrow"
        src="/right-arrow--2--8.png"
      />

      <div className="absolute top-[4966px] left-[58px] w-[1329px] h-[685px] bg-white rounded-[30px] border-2 border-dashed border-[#6f6f6f]" />

      <div className="absolute top-[4979px] left-[75px] w-[430px] h-[270px] bg-[#ffffff47] rounded-[15px] border border-solid border-[#7e7e7e]" />

      <div className="absolute top-[4979px] left-[521px] w-[430px] h-[270px] bg-white rounded-[15px] border border-solid border-[#7e7e7e]" />

      <div className="absolute top-[4979px] left-[966px] w-[409px] h-[658px] bg-white rounded-[15px] border border-solid border-[#7e7e7e]" />

      <img
        className="absolute top-[5264px] left-[75px] w-[876px] h-[373px] rounded-[15px] border border-solid border-[#7e7e7e] object-cover"
        alt="Rectangle"
        src="/rectangle-413.png"
      />

      <div className="absolute top-[5064px] left-[calc(50.00%_-_673px)] w-[489px] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[35px] text-center tracking-[0] leading-[50px]">
        Month 3:
        <br />
        Internship Project
      </div>

      <img
        className="absolute top-[4979px] left-[988px] w-0.5 h-[658px]"
        alt="Line"
        src="/line-1043.svg"
      />

      {Array.from({ length: 23 }).map((_, index) => (
        <img
          key={`month3-right-hline-${index}`}
          className={`absolute top-[${5006 + index * 30}px] left-[966px] w-[409px] h-0.5`}
          alt="Line"
          src="/line-1054.svg"
        />
      ))}

      {Array.from({ length: 13 }).map((_, index) => (
        <img
          key={`month3-right-vline-${index}`}
          className={`absolute top-[4979px] left-[${988 + index * 30}px] w-0.5 h-[658px]`}
          alt="Line"
          src="/line-1043.svg"
        />
      ))}

      <img
        className="absolute top-[4979px] left-[543px] w-0.5 h-[269px]"
        alt="Line"
        src="/line-1076.svg"
      />

      {Array.from({ length: 9 }).map((_, index) => (
        <img
          key={`month3-mid-hline-${index}`}
          className={`absolute top-[${5007 + index * 30}px] left-[521px] w-[430px] h-0.5`}
          alt="Line"
          src="/line-1054.svg"
        />
      ))}

      {Array.from({ length: 14 }).map((_, index) => (
        <img
          key={`month3-mid-vline-${index}`}
          className={`absolute top-[4979px] left-[${543 + index * 30}px] w-0.5 h-[269px]`}
          alt="Line"
          src="/line-1076.svg"
        />
      ))}

      <img
        className="top-[5004px] left-[317px] w-[69px] h-[69px] absolute object-cover"
        alt="Drawing compass"
        src="/drawing-compass-4.png"
      />

      <div className="absolute top-[5017px] left-[calc(50.00%_-_175px)] w-[386px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
        An internship project is your chance to turn learning into real-world
        experience.
        <br /> It helps you apply your skills, solve practical problems, and
        build something meaningful.
        <br /> Think of it as your mini adventure — where ideas become projects
        and effort becomes growth!
      </div>

      <img
        className="absolute top-[5192px] left-[673px] w-[186px] h-0.5"
        alt="Vector"
        src="/vector-125.svg"
      />

      <img
        className="absolute top-[5101px] left-[669px] w-[218px] h-1"
        alt="Vector"
        src="/vector-126.svg"
      />

      <img
        className="absolute top-[5042px] left-[794px] w-[88px] h-0.5"
        alt="Vector"
        src="/vector-127.svg"
      />

      <img
        className="absolute top-[4989px] left-[908px] w-[30px] h-[26px]"
        alt="Group"
        src="/group-401.png"
      />

      {month3Skills.map((skill, index) => (
        <div
          key={`month3-skill-${index}`}
          className={`absolute ${skill.top} ${skill.left} w-[319px] h-[109px]`}
        >
          <img
            className="absolute top-0 -left-1 w-[325px] h-[117px]"
            alt="Washi tape clipart"
            src={skill.image}
          />
          <div
            className={`absolute ${skill.textTop} ${skill.textLeft} ${skill.width || ""} [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-[#3a3740] text-3xl ${skill.textAlign || ""} tracking-[0] leading-[30px] ${skill.textAlign ? "" : "whitespace-nowrap"}`}
          >
            {skill.name}
          </div>
        </div>
      ))}

      <img
        className="top-[5017px] absolute left-[374px] w-[74px] h-[74px] object-cover"
        alt="Curve arrow"
        src="/right-arrow--2--8.png"
      />

      <img
        className="top-[4286px] left-[1123px] w-[58px] h-[58px] absolute object-cover"
        alt="Right arrow"
        src="/right-arrow--2--8.png"
      />

      <img
        className="absolute top-[4778px] left-[17px] w-[139px] h-[139px] object-cover"
        alt="Ruler"
        src="/ruler-1.png"
      />

      <img
        className="absolute top-[4885px] left-[73px] w-[3px] h-[110px]"
        alt="Vector"
        src="/vector-131.svg"
      />

      <div className="absolute top-[5711px] left-[57px] w-[1329px] h-[685px] bg-white rounded-[30px] border-2 border-dashed border-[#6f6f6f]" />

      <img
        className="absolute top-[6009px] left-[495px] w-[876px] h-[373px] rounded-[15px] border border-solid border-[#7e7e7e] object-cover"
        alt="Rectangle"
        src="/rectangle-415.png"
      />

      <img
        className="absolute top-[5655px] left-[1372px] w-0.5 h-[94px]"
        alt="Vector"
        src="/vector-131.svg"
      />

      <img
        className="absolute top-[5743px] left-[1367px] w-2 h-2.5"
        alt="Vector"
        src="/vector-132.svg"
      />

      <img
        className="absolute top-[5746px] left-[1373px] w-[7px] h-[7px]"
        alt="Vector"
        src="/vector-133.svg"
      />

      <div className="absolute top-[5725px] left-[71px] w-[409px] h-[658px] bg-white rounded-[15px] border border-solid border-[#7e7e7e]" />

      <img
        className="absolute top-[5725px] left-[93px] w-0.5 h-[658px]"
        alt="Line"
        src="/line-1043.svg"
      />

      {Array.from({ length: 23 }).map((_, index) => (
        <img
          key={`month4-left-hline-${index}`}
          className={`absolute top-[${5752 + index * 30}px] left-[71px] w-[409px] h-0.5`}
          alt="Line"
          src="/line-1054.svg"
        />
      ))}

      {Array.from({ length: 13 }).map((_, index) => (
        <img
          key={`month4-left-vline-${index}`}
          className={`absolute top-[5725px] left-[${93 + index * 30}px] w-0.5 h-[658px]`}
          alt="Line"
          src="/line-1043.svg"
        />
      ))}

      <div className="absolute top-[5725px] left-[939px] w-[430px] h-[270px] bg-[#ffffff47] rounded-[15px] border border-solid border-[#7e7e7e]" />

      <div className="absolute top-[5810px] left-[calc(50.00%_+_191px)] w-[489px] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[35px] text-center tracking-[0] leading-[50px]">
        Month 4:
        <br />
        Work at Inteloite
      </div>

      <img
        className="top-[5752px] left-[1170px] w-[66px] h-[66px] absolute object-cover"
        alt="Drawing compass"
        src="/drawing-compass-4.png"
      />

      <div className="absolute top-[5725px] left-[495px] w-[430px] h-[270px] bg-white rounded-[15px] border border-solid border-[#7e7e7e]" />

      <img
        className="absolute top-[5725px] left-[517px] w-0.5 h-[269px]"
        alt="Line"
        src="/line-1076.svg"
      />

      {Array.from({ length: 9 }).map((_, index) => (
        <img
          key={`month4-mid-hline-${index}`}
          className={`absolute top-[${5752 + index * 30}px] left-[495px] w-[430px] h-0.5`}
          alt="Line"
          src="/line-1054.svg"
        />
      ))}

      {Array.from({ length: 14 }).map((_, index) => (
        <img
          key={`month4-mid-vline-${index}`}
          className={`absolute top-[5725px] left-[${517 + index * 30}px] w-0.5 h-[269px]`}
          alt="Line"
          src="/line-1076.svg"
        />
      ))}

      <div className="absolute top-[5762px] left-[calc(50.00%_-_201px)] w-[386px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
        Working at Inteloite means being part of a vibrant, creative team that
        turns ideas into digital stories. You&apos;ll get hands-on experience,
        collaborate with designers &amp; marketers and storytelling. It&apos;s
        less about theory, more about doing — learning fast, feedback fast, and
        growing fast.
      </div>

      <img
        className="absolute top-[5936px] left-[641px] w-[186px] h-0.5"
        alt="Vector"
        src="/vector-125.svg"
      />

      <img
        className="absolute top-[5845px] left-[672px] w-[218px] h-1"
        alt="Vector"
        src="/vector-126.svg"
      />

      <img
        className="absolute top-[5785px] left-[755px] w-[88px] h-0.5"
        alt="Vector"
        src="/vector-127.svg"
      />

      <img
        className="absolute top-[5735px] left-[882px] w-[30px] h-[26px]"
        alt="Group"
        src="/group-407.png"
      />

      {month4Skills.map((skill, index) => (
        <div
          key={`month4-skill-${index}`}
          className={`absolute ${skill.top} ${skill.left} w-[319px] h-[109px]`}
        >
          <img
            className="absolute top-0 -left-1 w-[325px] h-[117px]"
            alt="Washi tape clipart"
            src={skill.image}
          />
          <div
            className={`absolute ${skill.textTop} ${skill.textLeft} ${skill.width || ""} [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-[#3a3740] text-3xl ${skill.textAlign || ""} tracking-[0] leading-[30px] ${skill.textAlign ? "" : "whitespace-nowrap"}`}
          >
            {skill.name}
          </div>
        </div>
      ))}

      <img
        className="top-[5776px] left-[1122px] w-[58px] h-[58px] absolute object-cover"
        alt="Right arrow"
        src="/right-arrow--2--8.png"
      />

      <img
        className="absolute top-[4989px] left-[68px] w-2 h-[11px]"
        alt="Vector"
        src="/vector-132.svg"
      />

      <img
        className="absolute top-[4992px] left-[74px] w-[7px] h-2"
        alt="Vector"
        src="/vector-142.svg"
      />

      <img
        className="absolute top-[5542px] left-[1306px] w-[134px] h-[134px] object-cover"
        alt="Ruler"
        src="/ruler--2--1.png"
      />

      <div className="absolute top-[6456px] left-[58px] w-[1329px] h-[130px] rounded-[30px] border-2 border-dashed border-[#6f6f6f]" />

      <img
        className="absolute top-[6416px] left-[975px] w-32 h-32 object-cover"
        alt="Right down"
        src="/right-down-3.png"
      />

      <div className="absolute top-[6761px] left-[calc(50.00%_-_662px)] w-[270px] h-[41px] flex">
        <div className="w-[272px] h-[41px] relative">
          <div className="absolute top-0 left-0 w-[270px] h-[41px] bg-[#ffffff33] rounded-[20px] shadow-[0px_4px_4px_#00000040,inset_0px_4px_4px_#c3c3c340]" />
          <div className="absolute top-3 left-[72px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap">
            Internship Projects
          </div>
        </div>
      </div>

      <div className="absolute top-[6832px] left-[calc(50.00%_-_662px)] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px] whitespace-nowrap">
        Capstone projects
      </div>

      <div className="absolute top-[6430px] left-[83px] w-[52px] h-[55px]">
        <div className="absolute top-0 left-[23px] w-[7px] h-[55px] bg-[#6c8be8]" />
        <div className="absolute top-px left-[22px] w-[7px] h-[54px] bg-[#6c8be8] rotate-[114.23deg]" />
        <div className="absolute top-px left-[22px] w-[7px] h-[54px] bg-[#6c8be8] rotate-[57.09deg]" />
      </div>

      <img
        className="absolute top-[6822px] left-[49px] w-[57px] h-[57px] object-cover"
        alt="Cap"
        src="/cap-1.png"
      />

      <img
        className="absolute top-[6885px] left-[284px] w-[217px] h-1"
        alt="Vector"
        src="/vector-149.svg"
      />

      <img
        className="absolute top-[6893px] left-[352px] w-[142px] h-2.5"
        alt="Vector"
        src="/vector-150.svg"
      />

      <div className="absolute top-[7620px] left-[calc(50.00%_-_72px)] w-36 h-[50px] flex gap-11">
        <img
          className="w-[50px] h-[50px] object-cover"
          alt="Image"
          src="/image-109.png"
        />
        <img
          className="w-[50px] h
-[50px] object-cover"
          alt="Image"
          src="/image-109.png"
        />
      </div>

      <div className="absolute top-[7866px] left-[calc(50.00%_-_662px)] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px]">
        Ready to kickstart <br />
        your career?
      </div>

      <div className="absolute top-[8026px] left-[calc(50.00%_-_662px)] w-[531px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
        Apply now for the Full Stack Internship at Inteloite and gain hands-on
        industry experience.
      </div>

      {careerBenefits.map((benefit, index) => (
        <div
          key={`benefit-${index}`}
          className={`absolute ${benefit.top} left-[58px] w-[361px] h-14 flex gap-[35px]`}
        >
          <div className="w-[59px] h-14 flex bg-[#ecfdf3] rounded-[29.5px/28px]">
            <img
              className="mt-[5px] w-[46px] h-[46px] ml-[7px] object-cover"
              alt="Image"
              src="/image-97-5.png"
            />
          </div>
          <div className="mt-4 h-6 [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-black text-xl tracking-[0] leading-[normal] whitespace-nowrap">
            {benefit.text}
          </div>
        </div>
      ))}

      <img
        className="absolute top-[8811px] left-0 w-[1439px] h-px object-cover"
        alt="Line"
        src="/line-149.svg"
      />

      <img
        className="absolute top-[8812px] left-0 w-px h-[588px] object-cover"
        alt="Line"
        src="/line-190.svg"
      />

      {footerVerticalLines.map((line, index) => (
        <img
          key={`footer-vline-${index}`}
          className={`absolute top-[8767px] ${line.left} w-px h-[633px] object-cover`}
          alt="Line"
          src="/line-198.svg"
        />
      ))}

      {footerHorizontalLines.map((line, index) => (
        <img
          key={`footer-hline-${index}`}
          className={`absolute ${line.top} left-0 w-[1439px] h-px object-cover`}
          alt="Line"
          src="/line-149.svg"
        />
      ))}

      <div className="absolute top-[8766px] -left-px w-[1440px] h-[634px] flex">
        <div className="w-[1440px] flex">
          <div className="w-[1440px] h-[634px] relative bg-[#ffffff1a] shadow-[inset_0px_4px_4px_#e9e9e9]">
            <div className="absolute top-[578px] left-[calc(50.00%_-_166px)] [font-family:'Inter',Helvetica] font-normal text-black text-sm tracking-[0] leading-[50px] whitespace-nowrap">
              © 2025 Inteloite Technologies. All rights reserved.
            </div>

            {footerSections.map((section, index) => (
              <div
                key={`footer-section-${index}`}
                className={`absolute top-[113px] ${section.left} flex`}
              >
                <div className="[font-family:'Source_Sans_Pro',Helvetica] font-normal text-black text-base tracking-[0] leading-4">
                  <span className="font-semibold leading-[50px]">
                    {section.title}
                    <br />
                  </span>
                  <span className="text-sm leading-[50px]">
                    {section.items.map((item, idx) => (
                      <React.Fragment key={idx}>
                        {item}
                        {idx < section.items.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </span>
                </div>
              </div>
            ))}

            <div className="absolute top-[453px] left-[87px] w-[173px] h-[25px] flex gap-3">
              {socialIcons.map((icon, index) => (
                <img
                  key={`social-${index}`}
                  className="w-[25px] h-[25px] object-cover"
                  alt="Image"
                  src={icon}
                />
              ))}
            </div>

            <div className="absolute top-[486px] left-[calc(50.00%_-_348px)] w-[696px] h-[60px] flex gap-[25px]">
              {partnerLogos.map((logo, index) => (
                <img
                  key={`partner-${index}`}
                  className={`${index === 0 ? "w-[109px] h-[60px]" : index === 1 ? "w-[138px] h-[60px]" : index === 2 ? "mt-px w-[161px] h-[59px]" : index === 3 ? "mt-px w-[57px] h-[57px]" : "mt-1.5 w-[53px] h-[52px]"} ${index < 2 ? "object-cover" : ""}`}
                  alt={index === 0 || index === 1 ? "Image" : "Screenshot"}
                  src={logo}
                />
              ))}
            </div>

            <img
              className="absolute top-[450px] left-[1075px] w-[340px] h-9 object-cover"
              alt="Bold ideas black"
              src="/bold-ideas-black-1.png"
            />
          </div>
        </div>
      </div>

      <img
        className="absolute top-[9335px] left-0 w-[1440px] h-2.5"
        alt="Line"
        src="/line-7.svg"
      />

      <img className="absolute w-[10.76%] h-0 top-0 left-0" alt="Vector" />

      <div className="absolute top-[2802px] left-[87px] w-[1276px] h-[60px] flex">
        {frontendSkills.map((skill, index) => (
          <React.Fragment key={`frontend-skill-${index}`}>
            <img
              className={`w-[60px] h-[60px] ${index > 0 ? "ml-[100px]" : ""}`}
              alt={skill.name}
              src={skill.logo}
            />
            <div
              className={`mt-2.5 h-10 ml-2.5 [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-3xl tracking-[0] leading-10 whitespace-nowrap ${skill.color}`}
            >
              {skill.name}
            </div>
          </React.Fragment>
        ))}
      </div>

      <div className="absolute top-[2969px] left-[87px] w-[1228px] h-[63px] flex">
        {backendSkills.map((skill, index) => (
          <React.Fragment key={`backend-skill-${index}`}>
            <img
              className={`${index === 0 ? "mt-[3px]" : index === 4 ? "mt-px" : "mt-[3px]"} w-[60px] h-[60px] ${index === 0 ? "" : index === 1 ? "ml-[89px]" : index === 2 ? "ml-[53px]" : index === 3 ? "ml-[106px]" : "ml-[49px]"}`}
              alt={skill.name}
              src={skill.logo}
            />
            <div
              className={`${index === 0 ? "mt-[18px]" : index === 1 ? "mt-[13px]" : "mt-2.5"} h-10 ml-2.5 [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-3xl tracking-[0] leading-10 whitespace-nowrap ${skill.color}`}
            >
              {skill.name}
            </div>
          </React.Fragment>
        ))}
      </div>

      <img
        className="absolute top-[7824px] left-[61px] w-14 h-14 object-cover"
        alt="Speed"
        src="/speed-1.png"
      />

      <img
        className="absolute top-[7989px] left-[184px] w-[191px] h-2"
        alt="Vector"
        src="/vector-83.svg"
      />

      <img
        className="absolute top-[7997px] left-[252px] w-[132px] h-2"
        alt="Vector"
        src="/vector-177.svg"
      />

      <img
        className="absolute top-[7728px] left-[765px] w-[675px] h-[876px]"
        alt="Gemini generated"
        src="/gemini-generated-image-qmbfi7qmbfi7qmbf-1.png"
      />

      <img
        className="absolute top-[71px] left-[86px] w-[161px] h-14 object-cover"
        alt="Frame"
        src="/frame-76--1--1.png"
      />

      <div className="absolute top-[8855px] left-[62px] w-[355px] h-[138px]">
        <img
          className="absolute top-0 left-12 w-[30px] h-[30px] object-cover"
          alt="Aim"
          src="/aim-2.png"
        />
        <img
          className="absolute top-[90px] left-[109px] w-[173px] h-[11px]"
          alt="Group"
          src="/group-485.png"
        />
        <img
          className="top-32 left-[58px] h-2.5 absolute w-2.5 object-cover"
          alt="Down arrow"
          src="/down-arrow-8.png"
        />
        <div className="absolute top-[31px] left-[21px] w-[84px] h-[83px] rounded-[42px/41.5px] border-2 border-dashed border-[#3478bd]" />
        <img
          className="top-7 left-[62px] w-px h-[103px] absolute object-cover"
          alt="Arrow"
          src="/arrow-1.svg"
        />
        <img
          className="top-[72px] left-1.5 w-[99px] h-px absolute object-cover"
          alt="Arrow"
          src="/arrow-2.svg"
        />
        <div className="absolute top-24 left-[121px] w-[92px] [font-family:'Walter_Turncoat',Helvetica] font-normal text-[#3478bd] text-[10px] tracking-[0] leading-5 whitespace-nowrap">
          Building the future
        </div>
        <div className="absolute top-9 left-[206px] w-[61px] [font-family:'Walter_Turncoat',Helvetica] font-normal text-[#3478bd] text-[10px] tracking-[0] leading-5 whitespace-nowrap">
          Future tech
        </div>
        <img
          className="top-[68px] left-0 h-2.5 absolute w-2.5 object-cover"
          alt="Down arrow"
          src="/down-arrow-8.png"
        />
        <img
          className="top-[90px] left-[279px] h-[11px] absolute w-2.5 object-cover"
          alt="Down arrow"
          src="/down-arrow-8.png"
        />
        <img
          className="absolute top-[3px] left-[236px] w-[115px] h-[115px] object-cover"
          alt="Arrow left"
          src="/arrow-left-2.png"
        />
        <img
          className="absolute top-9 left-7 w-[258px] h-[89px] object-cover"
          alt="Frame"
          src="/frame-76--1--1.png"
        />
      </div>

      <div className="absolute top-[590px] left-[calc(50.00%_-_285px)] w-[571px] h-[53px] flex gap-[13px]">
        <Button className="w-[308px] h-[53px] p-0 gap-[101px] bg-[#191819] rounded-[10px] overflow-hidden hover:bg-[#191819]/90">
          <img
            className="mt-px w-24 h-[51.5px] ml-[-94px]"
            alt="Vector"
            src="/vector-197-1.svg"
          />
          <div className="mt-[7px] w-[101px] h-10 [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-white text-xl tracking-[0] leading-10 whitespace-nowrap">
            Enroll Now
          </div>
        </Button>
        <Button
          variant="outline"
          className="w-[250px] h-[53px] p-0 gap-[11px] rounded-[10px] border-2 border-solid border-[#191819] overflow-hidden hover:bg-transparent"
        >
          <img
            className="mt-[13px] w-[25px] h-[25px] ml-3.5 object-cover"
            alt="Image"
            src="/image-96-2.png"
          />
          <div className="mt-[7px] w-[186px] h-10 [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-[#191819] text-xl tracking-[0] leading-10 whitespace-nowrap">
            Download Brochure
          </div>
        </Button>
      </div>

      <Button className="absolute top-[6494px] left-[445px] w-[504px] h-[53px] bg-[#191819] rounded-[10px] overflow-hidden hover:bg-[#191819]/90 p-0">
        <img
          className="absolute top-0 left-[-156px] w-[161px] h-[52px]"
          alt="Vector"
          src="/vector-198.svg"
        />
        <div className="absolute top-[7px] left-[calc(50.00%_-_54px)] w-[108px] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-white text-xl tracking-[0] leading-10">
          Enroll Now
        </div>
      </Button>

      <div className="absolute top-[8558px] left-[calc(50.00%_-_662px)] w-[571px] h-[53px] flex gap-[13px]">
        <Button className="w-[308px] h-[53px] p-0 gap-[101px] bg-[#191819] rounded-[10px] overflow-hidden hover:bg-[#191819]/90">
          <img
            className="mt-px w-24 h-[51.5px] ml-[-94px]"
            alt="Vector"
            src="/vector-197.svg"
          />
          <div className="mt-[7px] w-[101px] h-10 [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-white text-xl tracking-[0] leading-10 whitespace-nowrap">
            Enroll Now
          </div>
        </Button>
        <Button
          variant="outline"
          className="w-[250px] h-[53px] p-0 gap-[11px] rounded-[10px] border-2 border-solid border-[#191819] overflow-hidden hover:bg-transparent"
        >
          <img
            className="mt-[13px] w-[25px] h-[25px] ml-3.5 object-cover"
            alt="Image"
            src="/image-96-2.png"
          />
          <div className="mt-[7px] w-[186px] h-10 [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-[#191819] text-xl tracking-[0] leading-10 whitespace-nowrap">
            Download Brochure
          </div>
        </Button>
      </div>
    </div>
  );
};
