import CertificateViewer from "./CertificateViewer.jsx";
import htmlcss from './certificate/htmlcss.png';
import internship from './certificate/internship.png';
import indianapolis from './certificate/indianapolis.png';
import github from './certificate/github.png';

function Certificates() {
  return (
    <section
      id="certificates"
      className="w-full bg-gray-900 flex flex-col items-center py-8 md:py-16 px-4 sm:px-6"
    >
      <h1 className="text-3xl bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent sm:text-4xl md:text-5xl font-bold text-center">Certificates</h1>
      <div className="w-24 sm:w-32 md:w-36 h-1 border-b-4 rounded-2xl mt-4" style={{ borderColor: "#3DC2EC" }}></div>
      <div className="flex flex-col flex-wrap sm:flex-row justify-baseline w-full mx-auto px-4 mt-8 md:mt-10 gap-6 sm:gap-8">
        <CertificateViewer imagePath={htmlcss} />
        <CertificateViewer imagePath={internship} />
        <CertificateViewer imagePath={indianapolis} />
        <CertificateViewer imagePath={github} />
      </div>
    </section>
  );
}
export default Certificates;