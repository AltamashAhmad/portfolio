import SecurityLabVisual from './SecurityLabVisual';
import InterviewAIVisual from './InterviewAIVisual';
import DroneVisual from './DroneVisual';
import PropertyVisual from './PropertyVisual';

const VISUALS = {
  'security-lab': SecurityLabVisual,
  'interview-ai': InterviewAIVisual,
  drone: DroneVisual,
  property: PropertyVisual,
};

// Animated mockup of the project when one exists, otherwise its static image.
function ProjectVisual({ project }) {
  const Visual = VISUALS[project.visual];
  if (Visual) return <Visual />;
  return <img src={project.image} alt={project.title} loading="lazy" className="h-full w-full object-cover" />;
}

export default ProjectVisual;
