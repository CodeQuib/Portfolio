import profile from '../assets/profile.jpg';
import QualificationTree from './QualificationTree';

function About() {
    return (
        <section id='about' className='w-full flex flex-col md:flex-row justify-center bg-gray-900 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-16 md:py-22 gap-y-6 lg:gap-x-8'>
            <div className='max-w-xl mx-auto'>
                {/* Centered About Me Heading */}
                <div className='flex flex-col items-center mb-8 md:mb-12'>
                    <h1 className="text-3xl bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent sm:text-4xl md:text-5xl font-bold text-center">
                        About Me
                    </h1>
                    <div style={{borderColor:"#3DC2EC"}} className='w-24 sm:w-32 md:w-36 h-1 border-b-4 rounded-2xl mt-4'></div>
                </div>
                <div className="text-base sm:text-lg text-gray-300">
                            <p className='mb-4'>
                                I'm a motivated and detail-oriented Computer Science and Engineering student from Galgotias College of Engineering and Technology. 
                                I have a strong foundation in programming, data structures, and software development, with practical experience 
                                in building responsive web applications.
                            </p>
                            <p className='mb-4'>
                                I enjoy blending logic with creativity to solve real-world problems through technology. 
                                I'm currently enhancing my frontend development skills through internships and personal projects.
                            </p>
                            <p>
                                Passionate about innovation, teamwork, and continuous learning, I'm always eager to contribute 
                                to impactful projects and grow in a dynamic environment.
                            </p>
                </div>
            </div>
            {/* Qualifications - Moved upward */}
            <div className='w-full h-auto'>
                <QualificationTree />
            </div>
        </section>
    );
}

export default About;