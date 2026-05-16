const scenes = [
  {
    date: "1990s",
    headline: "Grunge, Minimalism, and the Supermodel Era",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
    description: "The 1990s gave fashion two opposing personalities: the raw, rebellious energy of grunge — think flannel shirts, combat boots, and ripped denim — alongside the clean-lined minimalism championed by designers like Calvin Klein and Jil Sander. Supermodels ruled runways and magazine covers, making fashion feel both aspirational and countercultural at once."
  },
  {
    date: "2000s",
    headline: "Low-Rise, Logomania, and Y2K Maximalism",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    description: "The 2000s embraced excess with open arms: ultra-low-rise jeans, velour tracksuits, platform boots, and every surface covered in visible luxury logos. Pop stars and reality TV shaped what millions wore, and fashion became inseparable from celebrity culture. It was bold, unapologetic, and utterly of its moment."
  },
  {
    date: "2010s",
    headline: "Streetwear Rises and Instagram Changes Everything",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
    description: "The 2010s blurred the line between street and runway as athleisure, sneaker culture, and oversized silhouettes moved from the sidewalk to the catwalk. Instagram transformed ordinary people into style influencers, democratizing fashion in ways the industry had never seen. The decade ended with a growing conversation about sustainability and what we truly owe to the clothes we wear."
  },
  {
    date: "2020s",
    headline: "Quiet Luxury, Cottagecore, and Conscious Dressing",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    description: "The 2020s are defined by contradiction and coexistence: maximalist dopamine dressing sits alongside the understated elegance of quiet luxury, while cottagecore romanticism and Y2K nostalgia trend simultaneously on social media. Consumers are thinking harder about where their clothes come from, pushing fashion toward greater transparency, circularity, and authentic self-expression."
  }
];

const slider = document.getElementById("timeline-slider");
const dateEl = document.getElementById("scene-date");
const headlineEl = document.getElementById("scene-headline");
const imageEl = document.getElementById("scene-image");
const descEl = document.getElementById("scene-description");
const sceneDisplay = document.getElementById("scene-display");

function updateScene(index) {
  const scene = scenes[index];

  // Trigger fade animation by cloning the node trick
  sceneDisplay.style.animation = "none";
  sceneDisplay.offsetHeight; // reflow
  sceneDisplay.style.animation = "";

  dateEl.textContent = scene.date;
  headlineEl.textContent = scene.headline;
  imageEl.src = scene.image;
  imageEl.alt = scene.headline;
  descEl.textContent = scene.description;
}

// Init
updateScene(0);

slider.addEventListener("input", function () {
  updateScene(parseInt(this.value));
});
