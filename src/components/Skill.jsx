import PropTypes from 'prop-types';

export default function Skill({ title, logo }) {
  return (
            <article
          className=" bg-gray-800/70 flex hover:bg-gray-700 transition-all hover:text-purple-900 hover:-translate-y-1 hover:scale-110 justify-start gap-2 md:gap-0 border-[1px] rounded-2xl px-2 backdrop-blur-md py-2 border-unactive items-center w-full md:w-60"
          role="listitem"
          itemScope
          itemType="https://schema.org/TechArticle"
        >
          <div className="Logo w-11 md:w-20">
            <img
              className="w-[80%] rounded-lg p-1 bg-dark1 h-[80%]"
              src={logo}
              alt={`${title} icon`}
              loading="lazy"
              itemProp="image"
            />
          </div>
          <div className="flex flex-col text-left leading-3 text-gray-300">
            <h3 
              className="title md:text-lg"
              itemProp="name"
        >
          {title}
        </h3>
      </div>
    </article>
  );
}

Skill.propTypes = {
  title: PropTypes.string.isRequired,
  logo: PropTypes.string.isRequired
};
