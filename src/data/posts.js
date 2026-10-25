// Blog posts and tutorials. Newest first.
//
// Fields:
//   slug     – URL id (lowercase-with-dashes)
//   cover    – optional cover image inside /public, e.g. '/posts/llm-plans/cover.jpg'
//              (16:9, ideally 1600 × 900 px)
//   sections – the article body; each section can have paragraphs, a list, code,
//              and/or an image:
//                image: { src: '/posts/llm-plans/diagram.png', caption: 'Shown under the image' }
//              (inside images: 1600 px wide, any height)

export const blogs = [
  {
    slug: 'let-the-llm-plan-not-fly',
    cover: '/posts/let-the-llm-plan/cover.jpg',
    title: 'Let the language model plan, not fly',
    date: '2026-10-22',
    author: 'URAN Research Group',
    readTime: '5 min read',
    tags: ['LLM', 'Autonomy', 'Safety'],
    summary:
      'Language models are good at understanding what people mean. They are not good at being trusted with coordinates.',
    sections: [
      {
        paragraphs: [
          'Telling a drone what to do in plain language is an appealing idea. "Take off, fly over to the north gate, circle it once and come back." Large language models understand sentences like that surprisingly well. The tempting next step is to let the model write the flight commands directly.',
          'That step is where things go wrong.',
        ],
      },
      {
        heading: 'Models are confident, not careful',
        paragraphs: [
          'A language model will happily produce a latitude with six decimal places. It will look right, and it might even be close. But the model has no idea where the drone actually is, how much battery is left, or how high it is allowed to fly. When it gets a number wrong, nothing about the output tells you.',
          'For a chatbot, a confident mistake is embarrassing. For an aircraft, it is a crash.',
        ],
      },
      {
        heading: 'Split the job in two',
        paragraphs: [
          'A safer design gives the model a narrower job. Instead of producing coordinates, it produces a short structured plan that describes intent: take off to 10 m, go to a named place, fly a circle of a given radius, return home.',
          'A separate, ordinary piece of code then turns that plan into real waypoints. It looks up places from a list it trusts, reads the drone\'s current position and battery from live telemetry, does the geometry, and checks every result against fixed safety limits.',
        ],
      },
      {
        heading: 'What this buys you',
        list: [
          'A wrong model output can produce a rejected plan, but not a dangerous flight.',
          'Safety limits live in code and configuration, where no prompt can change them.',
          'The plan is small and readable, so a person can check it before anything moves.',
          'The model can be swapped or retrained without touching the flight logic.',
        ],
      },
      {
        heading: 'The model still does the hard part',
        paragraphs: [
          'None of this makes the model less useful. Understanding loose, messy human instructions, with units, typos, and half-finished thoughts, is exactly what it is good at. It just should not be the last thing standing between a sentence and a spinning propeller.',
        ],
      },
    ],
  },
  {
    slug: 'approve-the-plan-before-takeoff',
    cover: '/posts/approve-the-plan/cover.jpg',
    title: 'Why a person should approve the plan before the drone takes off',
    date: '2026-10-16',
    author: 'URAN Research Group',
    readTime: '4 min read',
    tags: ['Human in the loop', 'Interface design'],
    summary:
      'Autonomy does not have to mean nobody is watching. A short confirmation step catches the mistakes that matter.',
    sections: [
      {
        paragraphs: [
          'There is a quiet assumption that an autonomous drone should go straight from command to flight. In practice, one of the most useful things a system can do is stop for a moment and show the operator what it is about to do.',
        ],
      },
      {
        heading: 'Misunderstandings are normal',
        paragraphs: [
          'People are vague. "Go to the pond" is clear until there are two ponds. "Fly a bit higher" means something different to everyone. Even a very good model will sometimes pick the wrong reading of a sentence, and it will not always know that it has.',
          'A confirmation step turns those silent misunderstandings into visible ones.',
        ],
      },
      {
        heading: 'What a good plan preview shows',
        list: [
          'A one-line summary in plain words.',
          'The steps in order, with the places and altitudes involved.',
          'The path drawn on a map, so odd detours stand out at a glance.',
          'An estimate of how long the mission will take.',
          'Two clear choices: run it, or throw it away.',
        ],
      },
      {
        heading: 'Fast enough not to annoy',
        paragraphs: [
          'The preview only helps if people actually read it. That means it has to be short and quick to approve. A wall of numbers trains operators to click "confirm" without looking, which is worse than having no check at all.',
        ],
      },
      {
        heading: 'It keeps the operator in charge',
        paragraphs: [
          'Approval is not only a safety net. It also keeps responsibility where it belongs. The system proposes; a person decides. As autonomy improves, that step can get lighter, but it is a good default while the technology earns trust.',
        ],
      },
    ],
  },
  {
    slug: 'lora-adapters-on-the-edge',
    cover: '/posts/lora-adapters/cover.jpg',
    title: 'One small model, many skills: LoRA adapters on the edge',
    date: '2026-10-09',
    author: 'URAN Research Group',
    readTime: '5 min read',
    tags: ['LoRA', 'Edge AI', 'LLM'],
    summary:
      'Running several specialised models on a small onboard computer is hard. Sharing one base model between them makes it possible.',
    sections: [
      {
        paragraphs: [
          'A drone that understands language often needs more than one skill. One part of the system turns commands into flight plans. Another decides what kind of job is being asked for. Another breaks a long request into steps. Each of these works better when it is trained for its own task.',
          'On a desktop GPU, you could simply run several models. On a small computer strapped to an aircraft, memory runs out fast.',
        ],
      },
      {
        heading: 'What LoRA changes',
        paragraphs: [
          'LoRA (low-rank adaptation) fine-tunes a model without changing its original weights. Instead, it learns a small set of extra matrices that sit alongside them. The result is an adapter that is often only tens of megabytes, compared with gigabytes for the model itself.',
          'Because the base model stays the same, several adapters can share it. Load the base once, keep a few adapters next to it, and pick the right one for each request.',
        ],
      },
      {
        heading: 'Why this suits drones',
        list: [
          'Memory: one base model plus small adapters fits where several full models never would.',
          'Specialisation: each adapter can be trained, tested, and improved on its own.',
          'Updates: shipping a new skill means copying a small file, not a whole model.',
          'Serving: tools such as vLLM can serve many adapters from one running server.',
        ],
      },
      {
        heading: 'The trade-offs',
        paragraphs: [
          'Adapters are not free. Switching between them adds a little overhead, and a small base model limits what any adapter can learn. Quantising the base model to 4 bits saves memory but can cost some accuracy. The right balance depends on how fast the system needs to answer and how much the onboard computer can carry.',
          'Still, for a system that needs several narrow skills and has very little room, sharing one model is one of the most practical tricks available.',
        ],
      },
    ],
  },
  {
    slug: 'teaching-a-small-model-with-a-big-one',
    cover: '/posts/teaching-small-model/cover.jpg',
    title: 'Teaching a small model with a big one',
    date: '2026-10-02',
    author: 'URAN Research Group',
    readTime: '6 min read',
    tags: ['Distillation', 'Datasets', 'LLM'],
    summary:
      'Large models are too heavy to fly. They can still help train the small ones that do.',
    sections: [
      {
        paragraphs: [
          'Specialised tasks need specialised training data, and good data for a narrow problem like drone mission planning rarely exists. Writing thousands of examples by hand is slow. A common shortcut is to let a large "teacher" model write them, then train a small "student" model on the result.',
        ],
      },
      {
        heading: 'How it works',
        list: [
          'Ask the teacher to write many varied requests: different phrasings, units, mistakes, and combinations.',
          'Ask the teacher to answer each request in the exact output format the student will use.',
          'Check every answer automatically and throw away the ones that fail.',
          'Train the student on what is left.',
        ],
      },
      {
        heading: 'Trust nothing the teacher writes',
        paragraphs: [
          'The teacher is better than the student, not perfect. It will sometimes invent values, skip details, or break the format. If those answers reach the training set, the student learns the mistakes too.',
          'The most useful habit is to validate every generated example with the same code that will check the student\'s output at runtime. If an answer would be rejected in the real system, it should never be used for training. It is also worth asking a second, independent pass to agree with the first and dropping the examples where it does not.',
        ],
      },
      {
        heading: 'Variety matters more than volume',
        paragraphs: [
          'A thousand slightly different copies of the same sentence teach very little. A smaller set that covers short and long requests, vague and precise ones, and requests that should be refused teaches far more. Removing near-duplicates before training is a cheap way to keep the data honest.',
        ],
      },
      {
        heading: 'The catch',
        paragraphs: [
          'When the teacher writes both the training data and the test data, good test scores can be misleading: the student is being graded on how well it imitates the teacher. A set of test requests written by real people, kept completely separate, is the only way to know how the system will behave with real operators.',
        ],
      },
    ],
  },
  {
    slug: 'obstacle-avoidance-is-harder-than-it-looks',
    cover: '/posts/obstacle-avoidance/cover.jpg',
    title: 'Obstacle avoidance is harder than it looks',
    date: '2026-09-24',
    author: 'URAN Research Group',
    readTime: '6 min read',
    tags: ['Obstacle avoidance', 'Sensors', 'Navigation'],
    summary:
      '"If something is in front, go around it" sounds simple. Getting a drone to actually do it is a different story.',
    sections: [
      {
        paragraphs: [
          'The first version of obstacle avoidance usually fits on a napkin. Measure the distance ahead. If it is too short, stop, step to the side with more room, and carry on. In simulation, against a single wall, it even works.',
          'Then the obstacles get more interesting.',
        ],
      },
      {
        heading: 'Narrow sensors miss corners',
        paragraphs: [
          'Cheap distance sensors such as ultrasonic modules see a narrow cone straight ahead. A drone flying slightly sideways past the corner of a building may not see the corner at all until it is far too close. Side sensors that only look at exactly 90 degrees have the same blind spots.',
        ],
      },
      {
        heading: 'Detecting late means stopping hard',
        paragraphs: [
          'Every sensor has a maximum range, and every system has a delay between measuring and reacting. If an obstacle only becomes visible at a metre or two, the drone has to be flying slowly to stop in time. That makes speed limits near obstacles a matter of physics, not preference.',
        ],
      },
      {
        heading: 'Going around is not the same as getting past',
        paragraphs: [
          'A classic failure looks like a zig-zag. The drone sidesteps, sees a clear path, and resumes its original straight line, which leads straight back into the same obstacle. It needs to remember that the obstacle is still there, and follow its edge until the way to the goal is genuinely open. Algorithms from the "Bug" family, which follow walls until the goal direction clears, were designed for exactly this.',
        ],
      },
      {
        heading: 'Simple rules still have a place',
        list: [
          'If sensor data stops arriving, hover. Flying blind is never the right default.',
          'Limit speed based on how far ahead you can see.',
          'When every option fails, hand the decision back to a person.',
          'Make sure only one piece of software is in control of avoidance at any time.',
        ],
      },
      {
        heading: 'It is a system problem',
        paragraphs: [
          'Better avoidance rarely comes from one clever algorithm alone. It comes from wider sensor coverage, earlier detection, sensible speed limits, and an avoidance strategy that understands where the drone is trying to go. Each piece is simple; getting them to work together is the hard part.',
        ],
      },
    ],
  },
]

export const tutorials = [
  {
    slug: 'validate-llm-flight-plans',
    cover: '/posts/validate-llm-plans/cover.png',
    title: 'Turn a plain-English command into a validated flight plan',
    date: '2026-10-24',
    author: 'URAN Research Group',
    readTime: '20 min',
    level: 'Intermediate',
    tags: ['LLM', 'Python', 'Pydantic'],
    summary: 'Ask a language model for a structured plan, then check it strictly with Pydantic before anything flies.',
    sections: [
      {
        paragraphs: [
          'Language models are good at understanding requests and bad at following formats perfectly. The safe pattern is to ask for a small, structured plan and validate it strictly. Anything that fails is rejected instead of flown.',
        ],
      },
      {
        heading: 'What you will need',
        list: [
          'Python 3.10 or newer',
          'An OpenAI-compatible model endpoint, for example a local vLLM server',
        ],
        code: 'pip install pydantic openai',
      },
      {
        heading: '1. Describe the plan as a schema',
        paragraphs: [
          'Each step has a kind, and each kind has its own fields and limits. The discriminator tells Pydantic which model to use for each step. Note that the plan names places; it never contains coordinates.',
        ],
        code: `from typing import Annotated, Literal, Union
from pydantic import BaseModel, Field


class Takeoff(BaseModel):
    kind: Literal["takeoff"]
    altitude_m: float = Field(gt=0, le=50)


class GoTo(BaseModel):
    kind: Literal["go_to"]
    place: str


class Circle(BaseModel):
    kind: Literal["circle"]
    place: str
    radius_m: float = Field(gt=2, le=100)


class Land(BaseModel):
    kind: Literal["land"]


Step = Annotated[Union[Takeoff, GoTo, Circle, Land], Field(discriminator="kind")]


class Plan(BaseModel):
    steps: list[Step] = Field(min_length=1, max_length=20)`,
      },
      {
        heading: '2. Ask the model for JSON',
        paragraphs: [
          'Give the model the format and a list of places it is allowed to use. Temperature 0 keeps answers consistent.',
        ],
        code: `from openai import OpenAI

client = OpenAI(base_url="http://localhost:8000/v1", api_key="unused")

KNOWN_PLACES = ["north gate", "library", "sports field"]

SYSTEM = f"""Turn the operator's command into JSON: {{"steps": [...]}}.
Step kinds: takeoff(altitude_m), go_to(place), circle(place, radius_m), land.
Only use these places: {", ".join(KNOWN_PLACES)}.
Reply with JSON only."""


def ask_for_plan(command: str) -> str:
    response = client.chat.completions.create(
        model="your-model-name",
        temperature=0,
        messages=[
            {"role": "system", "content": SYSTEM},
            {"role": "user", "content": command},
        ],
    )
    return response.choices[0].message.content`,
      },
      {
        heading: '3. Validate, then check what the schema cannot',
        paragraphs: [
          'Pydantic catches wrong types, missing fields, and values outside the limits. A few rules depend on the real world, such as whether a place exists, so check those separately.',
        ],
        code: `from pydantic import ValidationError


def parse_plan(text: str) -> Plan | None:
    try:
        plan = Plan.model_validate_json(text)
    except ValidationError as error:
        print("Rejected:", error.errors()[0]["msg"])
        return None

    for step in plan.steps:
        if hasattr(step, "place") and step.place not in KNOWN_PLACES:
            print("Rejected: unknown place", step.place)
            return None

    if plan.steps[0].kind != "takeoff":
        print("Rejected: the plan must start with a take-off")
        return None

    return plan


plan = parse_plan(ask_for_plan("take off to 15 m, circle the library at 20 m and land"))
print(plan)`,
      },
      {
        heading: 'Where to go from here',
        list: [
          'Turn a valid plan into waypoints with ordinary code that reads the drone\'s real position.',
          'Show the plan to the operator and wait for approval before flying.',
          'Log every rejected answer. They show exactly where the model needs more training.',
        ],
      },
    ],
  },
  {
    slug: 'vllm-multiple-lora-adapters',
    cover: '/posts/vllm-lora-adapters/cover.png',
    title: 'Serve one model with several LoRA adapters using vLLM',
    date: '2026-10-19',
    author: 'URAN Research Group',
    readTime: '15 min',
    level: 'Intermediate',
    tags: ['vLLM', 'LoRA', 'LLM serving'],
    summary: 'Load a base model once and switch between fine-tuned adapters on every request.',
    sections: [
      {
        paragraphs: [
          'If you have fine-tuned several LoRA adapters on the same base model, you do not need a separate server for each one. vLLM can load the base model once and apply a different adapter per request.',
        ],
      },
      {
        heading: 'What you will need',
        list: [
          'Linux (or WSL) with an NVIDIA GPU',
          'Two or more LoRA adapters trained on the same base model, each in its own folder',
        ],
        code: 'pip install vllm',
      },
      {
        heading: '1. Start the server',
        paragraphs: [
          'Give each adapter a name with --lora-modules. --max-loras sets how many adapters can be active in one batch, and --max-lora-rank must be at least the rank you trained with.',
        ],
        code: `vllm serve Qwen/Qwen3-4B \\
  --enable-lora \\
  --max-loras 2 \\
  --max-lora-rank 16 \\
  --lora-modules planner=/path/to/planner-adapter \\
                 classifier=/path/to/classifier-adapter \\
  --port 8000`,
      },
      {
        heading: '2. Check what is loaded',
        paragraphs: ['The base model and each adapter appear as separate models:'],
        code: 'curl http://localhost:8000/v1/models',
      },
      {
        heading: '3. Pick an adapter per request',
        paragraphs: [
          'The server speaks the OpenAI API. To use an adapter, put its name in the model field.',
        ],
        code: `from openai import OpenAI

client = OpenAI(base_url="http://localhost:8000/v1", api_key="unused")

for adapter in ["planner", "classifier"]:
    reply = client.chat.completions.create(
        model=adapter,
        temperature=0,
        messages=[{"role": "user", "content": "fly to the library and land"}],
    )
    print(adapter, "->", reply.choices[0].message.content)`,
      },
      {
        heading: 'Tips',
        list: [
          'Qwen3 models "think" before answering by default. For short structured answers, pass extra_body={"chat_template_kwargs": {"enable_thinking": False}} to turn it off.',
          'If the GPU is shared with other programs, lower --gpu-memory-utilization (for example 0.7).',
          'A smaller --max-model-len saves memory when your prompts are short.',
        ],
      },
    ],
  },
]

// Page settings for each kind of post (used by the list and detail pages).
export const postKinds = {
  blog: {
    path: '/blog',
    posts: blogs,
    title: 'Blog',
    description: 'Ideas and lessons on language-driven autonomy, edge AI, and safe UAV navigation.',
    label: 'Blog',
  },
  tutorials: {
    path: '/tutorials',
    posts: tutorials,
    title: 'Tutorials',
    description: 'Hands-on guides to the tools behind intelligent drones.',
    label: 'Tutorial',
  },
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}
