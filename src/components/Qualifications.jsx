import CustomCard from "./CustomCard.jsx";
function Qualifications() {
  return (
            <div className="w-full bg-gray-900 mt-20 flex flex-col flex-wrap items-center">
            <h1 className="text-5xl bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent font-bold text-center ">Qualification</h1>
            <div style={{borderColor:"#3DC2EC"}} className='w-36 h-1 border-b-4 rounded-2xl mt-4'></div>
            <div className="flex flex-col flex-wrap md:flex-row justify-center items-center max-w-7xl mx-auto px-4 mt-10 gap-x-8 gap-y-10">
          <CustomCard
            heading="B.Tech in CSE"
            paragraphs={[
              "Galgotias College of Engineering and Technology (2022-2026)",
              "Greater Noida, U.P. India",
              "Currently pursuing."
              ]}/>
          <CustomCard
            heading="Intermediate - PCM"
            paragraphs={[
              "Varanasi Public School",
              "Varanasi, U.P. India",
              "Completed in 2021 with 93% marks."
              ]}/>
          <CustomCard
            heading="High School"
            paragraphs={[
              "Varanasi Public School",
              "Varanasi, U.P. India",
              "Completed in 2019 with 94.6% marks."
              ]}/>
        </div>
        
    </div>
  );
}

export default Qualifications;