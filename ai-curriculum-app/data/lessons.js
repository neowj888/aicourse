// Data for the 30-day AI curriculum. Each entry represents a day's
// lesson including a key idea, real world examples, an analogy or mental
// model, and a mini exercise. Days 7, 14, 21 and 30 are recap days with
// associated quizzes (isQuiz: true).

const lessons = [
  {
    id: 1,
    title: 'What is Artificial Intelligence?',
    keyIdea:
      'Artificial Intelligence (AI) is the field of creating machines that mimic cognitive functions like learning and problem solving.',
    examples: 'Voice assistants like Siri and Alexa, recommendation systems on Netflix, and autonomous vehicles are all powered by AI.',
    analogy:
      'AI is like teaching a child to recognize patterns and make decisions based on experience.',
    exercise: 'List three AI systems you use daily.',
  },
  {
    id: 2,
    title: 'Machine Learning vs AI',
    keyIdea:
      'Machine Learning is a subset of AI focused on algorithms that learn from data. AI encompasses any technique enabling machines to emulate human intelligence.',
    examples: 'Spam filters and image recognition systems are examples of machine learning within the broader AI field.',
    analogy:
      'If AI is an orchestra, machine learning is one section focusing on pattern recognition.',
    exercise:
      'Think of a task that could be solved with rule‑based AI and one that would benefit from machine learning.',
  },
  {
    id: 3,
    title: 'Data and Training',
    keyIdea:
      'Data is the fuel for AI systems. Models learn patterns from large datasets during the training process.',
    examples:
      'Large text corpora power language models like ChatGPT, while image datasets such as ImageNet train vision systems.',
    analogy:
      'Data is like books and experiences that teach humans new skills.',
    exercise:
      'Identify the types of data needed to train a model to recognize handwritten digits.',
  },
  {
    id: 4,
    title: 'Supervised Learning',
    keyIdea:
      'Supervised learning uses labeled data to map inputs to outputs. The model learns to predict the correct label from examples.',
    examples:
      'Predicting house prices from features and classifying emails as spam or not spam are supervised learning tasks.',
    analogy:
      'It’s like a student learning with an answer key provided.',
    exercise:
      'Think of a supervised learning problem you encounter in daily life.',
  },
  {
    id: 5,
    title: 'Unsupervised Learning',
    keyIdea:
      'Unsupervised learning discovers patterns and structure in unlabeled data. The model tries to group or organize data without explicit instructions.',
    examples:
      'Customer segmentation in marketing and anomaly detection in network security are common unsupervised learning applications.',
    analogy:
      'Exploring a new city without a guide—you find your own way and discover interesting neighborhoods.',
    exercise:
      'Given a collection of photos, how might you group them without labels?',
  },
  {
    id: 6,
    title: 'Neural Networks Basics',
    keyIdea:
      'Neural networks are interconnected layers of nodes that transform inputs into outputs. Inspired by the brain, they can learn complex patterns.',
    examples:
      'Image and speech recognition systems often rely on neural networks to process data.',
    analogy:
      'Imagine layers of filters passing signals through like neurons in the brain.',
    exercise:
      'Sketch a simple three‑layer neural network and label the input, hidden, and output layers.',
  },
  {
    id: 7,
    title: 'Week 1 Recap',
    keyIdea:
      'Review the big ideas: what AI is, how machine learning fits within AI, the role of data, supervised vs unsupervised learning, and neural networks.',
    examples:
      'Revisit Siri and Netflix recommendations, and recall that models learn from large datasets.',
    analogy:
      'This recap is like summarizing the first chapter of a book before moving on.',
    exercise: 'Write down two questions you still have about week 1 topics.',
    isQuiz: true,
  },
  {
    id: 8,
    title: 'Deep Learning',
    keyIdea:
      'Deep learning refers to neural networks with many layers that automatically learn hierarchical features from data.',
    examples:
      'Systems like AlphaGo and voice recognition assistants rely on deep neural networks.',
    analogy:
      'Building a tall tower of neurons lets the model learn increasingly abstract patterns.',
    exercise:
      'List differences between shallow and deep neural networks.',
  },
  {
    id: 9,
    title: 'Convolutional Neural Networks',
    keyIdea:
      'Convolutional Neural Networks (CNNs) use convolutional layers to process spatial data like images by sliding filters over inputs.',
    examples:
      'Image classification and object detection are powered by CNNs.',
    analogy:
      'A CNN scans an image like your eyes scan a picture, focusing on one region at a time.',
    exercise:
      'Imagine how a CNN might identify a cat in a photo.',
  },
  {
    id: 10,
    title: 'Natural Language Processing',
    keyIdea:
      'Natural Language Processing (NLP) enables computers to understand and generate human language through techniques like tokenization, embeddings, and transformers.',
    examples:
      'Chatbots, translation services, and sentiment analysis tools rely on NLP.',
    analogy:
      'Learning a new language and grammar rules teaches a machine how to interpret text.',
    exercise:
      'Think of three NLP applications you use.',
  },
  {
    id: 11,
    title: 'Reinforcement Learning',
    keyIdea:
      'Reinforcement learning trains an agent to make decisions through trial and error, receiving rewards or penalties for actions.',
    examples:
      'Game‑playing AI agents and robots that learn to walk use reinforcement learning.',
    analogy:
      'It’s like training a dog with treats for good behavior.',
    exercise:
      'Describe how reinforcement learning could be used to teach a robot to navigate a maze.',
  },
  {
    id: 12,
    title: 'Generative Models',
    keyIdea:
      'Generative models learn the distribution of data to create new samples similar to the training data.',
    examples:
      'Generative Adversarial Networks (GANs) produce realistic images, and language models generate text.',
    analogy:
      'An artist inspired by previous works to create new pieces.',
    exercise: 'List pros and cons of generative models.',
  },
  {
    id: 13,
    title: 'Ethics in AI',
    keyIdea:
      'Ethical AI considers bias, fairness, transparency, and societal impact when designing and deploying AI systems.',
    examples:
      'Facial recognition controversies and discriminatory hiring algorithms highlight ethical challenges.',
    analogy:
      'Building a robot with a moral compass to ensure it makes fair decisions.',
    exercise:
      'Discuss one ethical concern that arises with AI.',
  },
  {
    id: 14,
    title: 'Week 2 Recap',
    keyIdea:
      'Review deep learning, CNNs, NLP, reinforcement learning, generative models, and ethical considerations.',
    examples:
      'Recall AlphaGo, GANs, chatbots, and fairness in AI.',
    analogy:
      'Like reviewing the second chapter of a book before continuing.',
    exercise: 'Summarize the biggest insight you gained from week 2.',
    isQuiz: true,
  },
  {
    id: 15,
    title: 'AI in Healthcare',
    keyIdea:
      'AI assists in diagnosis, drug discovery, personalized treatment plans, and patient monitoring.',
    examples:
      'AI analyzes medical images and predicts disease outbreaks using patient data.',
    analogy:
      'An intelligent assistant supporting doctors in making informed decisions.',
    exercise:
      'Research a case where AI improved patient outcomes.',
  },
  {
    id: 16,
    title: 'AI in Finance',
    keyIdea:
      'Financial institutions use AI for fraud detection, algorithmic trading, risk assessment, and customer service.',
    examples:
      'Chatbots answer banking queries, and trading algorithms analyze market data at lightning speed.',
    analogy:
      'A financial advisor that can analyze millions of transactions instantly.',
    exercise:
      'Consider the risks of AI‑driven trading.',
  },
  {
    id: 17,
    title: 'AI in Transportation',
    keyIdea:
      'AI powers self‑driving cars, optimizes logistics, and manages traffic flows to improve safety and efficiency.',
    examples:
      'Tesla Autopilot and ride‑sharing algorithms optimize routes and driving decisions.',
    analogy:
      'Having a smart co‑pilot that senses and reacts to road conditions.',
    exercise:
      'Think about how AI could reduce traffic jams.',
  },
  {
    id: 18,
    title: 'Explainable AI',
    keyIdea:
      'Explainable AI aims to make model decisions transparent and understandable to humans.',
    examples:
      'Techniques like LIME and SHAP explain why a model made a particular prediction.',
    analogy:
      'Showing your work in math class so others can follow your reasoning.',
    exercise:
      'Why is explainability crucial in healthcare AI applications?',
  },
  {
    id: 19,
    title: 'Computer Vision',
    keyIdea:
      'Computer vision enables computers to interpret and understand visual information from the world.',
    examples:
      'Face recognition, object detection, and optical character recognition (OCR).',
    analogy:
      'Teaching a machine to see like a human.',
    exercise:
      'Come up with three uses for computer vision in retail.',
  },
  {
    id: 20,
    title: 'Recommender Systems',
    keyIdea:
      'Recommender systems suggest items to users based on preferences and behavior using collaborative or content‑based filtering.',
    examples:
      'Netflix movie suggestions and Amazon product recommendations are classic recommender systems.',
    analogy:
      'A friend who knows your taste and makes personalized suggestions.',
    exercise:
      'Describe the difference between collaborative and content‑based filtering.',
  },
  {
    id: 21,
    title: 'Week 3 Recap',
    keyIdea:
      'Review AI applications in healthcare, finance, transportation, explainable AI, computer vision, and recommender systems.',
    examples:
      'Recall Tesla Autopilot, medical image analysis, and Netflix recommendations.',
    analogy:
      'Reviewing the third chapter highlights how AI is transforming industries.',
    exercise: 'What was the most surprising application of AI you learned about this week?',
    isQuiz: true,
  },
  {
    id: 22,
    title: 'Robotics and AI',
    keyIdea:
      'Robotics combines AI with mechanical systems to perform physical tasks autonomously or semi‑autonomously.',
    examples:
      'Warehouse robots, drones, and robotic vacuum cleaners use AI to navigate and interact with the environment.',
    analogy:
      'Giving a robot a brain so it can operate independently.',
    exercise:
      'List tasks where robots could assist humans.',
  },
  {
    id: 23,
    title: 'Autonomous Vehicles',
    keyIdea:
      'Autonomous vehicles use sensors, AI algorithms, and control systems to navigate without human drivers.',
    examples:
      'Self‑driving cars from Waymo and delivery robots on sidewalks.',
    analogy:
      'A chauffeur that never gets tired or distracted.',
    exercise:
      'Consider the societal impacts of autonomous vehicles.',
  },
  {
    id: 24,
    title: 'AI in Creativity and Art',
    keyIdea:
      'AI can generate art, music, and creative works by learning from existing styles and patterns.',
    examples:
      'AI music composition tools and DeepDream images demonstrate creative AI.',
    analogy:
      'An AI co‑artist drawing inspiration from patterns in past works.',
    exercise:
      'Try an AI art tool and reflect on the experience.',
  },
  {
    id: 25,
    title: 'AI Safety and Alignment',
    keyIdea:
      'AI safety and alignment ensure systems behave according to human values and avoid unintended harms.',
    examples:
      'Robust models resist adversarial attacks, and alignment research focuses on aligning AI goals with ours.',
    analogy:
      'Installing guardrails on a powerful machine.',
    exercise:
      'Why is alignment important for advanced AI?',
  },
  {
    id: 26,
    title: 'AI in Education',
    keyIdea:
      'AI personalizes learning experiences, automates grading, and provides tutoring at scale.',
    examples:
      'Adaptive learning platforms and automated essay scoring systems use AI to support students.',
    analogy:
      'A personalized tutor for every student.',
    exercise:
      'What are potential downsides of AI in education?',
  },
  {
    id: 27,
    title: 'Future of Work and AI',
    keyIdea:
      'AI will reshape the workforce by automating repetitive tasks and creating new roles requiring new skills.',
    examples:
      'Robotic process automation handles paperwork while new jobs emerge in AI oversight and maintenance.',
    analogy:
      'AI as a colleague augmenting human work.',
    exercise:
      'Identify a job that might change due to AI and how.',
  },
  {
    id: 28,
    title: 'AI Regulation and Policy',
    keyIdea:
      'Governments and organizations are developing regulations and policies to govern AI development and deployment.',
    examples:
      'The EU AI Act and various ethical guidelines set standards for safe AI.',
    analogy:
      'Establishing rules of the road for AI systems.',
    exercise:
      'Draft one regulation you think should exist for AI.',
  },
  {
    id: 29,
    title: 'AI Tools and Frameworks',
    keyIdea:
      'Popular tools like TensorFlow, PyTorch, and scikit‑learn provide building blocks for developing AI models.',
    examples:
      'Developers use these frameworks to build and train machine learning systems.',
    analogy:
      'A toolbox full of instruments for building AI solutions.',
    exercise:
      'Explore a simple tutorial using one of these tools.',
  },
  {
    id: 30,
    title: 'Week 4 Recap & Course Summary',
    keyIdea:
      'Reflect on robotics, autonomous vehicles, AI in creativity, safety and alignment, education, the future of work, regulation, and tools. This final recap ties the course together.',
    examples:
      'Recall warehouse robots, self‑driving cars, AI art, and regulatory efforts like the EU AI Act.',
    analogy:
      'Looking back on your journey before embarking on the next adventure.',
    exercise: 'Write a brief summary of what you learned over the 30‑day course and how you plan to apply it.',
    isQuiz: true,
  },
];

export default lessons;