import { useState } from "react";
import Modal from "./Model";
import Tabs from "./Tabs";
import Disclosure from "./Disclosure";
export default function Playground() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const tabs = [
    {
      id: "about",
      label: "About",
      content: (
        <div>
          <h3>About Me</h3>
          <p>
            I am an MCA student interested in frontend
            development and AI technologies.
          </p>
        </div>
      ),
    },
    {
      id: "skills",
      label: "Skills",
      content: (
        <div>
          <h3>Skills</h3>
          <p>
            HTML, CSS, JavaScript, React, Angular,
            Node.js and MongoDB.
          </p>
        </div>
      ),
    },
    {
      id: "projects",
      label: "Projects",
      content: (
        <div>
          <h3>Projects</h3>
          <p>
            Question Paper Generator, Weather Forecast
            Application and other frontend projects.
          </p>
        </div>
      ),
    },
  ];

  return (
    <main className="playground">
      <h1>Accessibility Playground</h1>

      {/* Modal */}

      <section>
        <h2>Modal Dialog</h2>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
        >
          Open Modal
        </button>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Example Modal"
        >
          <p>
            This is an accessible modal created from scratch.
          </p>

          <label htmlFor="name">Your Name</label>

          <input
            id="name"
            type="text"
            placeholder="Enter your name"
          />
        </Modal>
      </section>

      {/* Tabs */}

      <section>
        <h2>Tabs</h2>

        <Tabs tabs={tabs} />
      </section>

      <section>
  <h2>Disclosure</h2>

  <Disclosure title="What is React?">
    <p>
      React is a JavaScript library for building
      user interfaces.
    </p>
  </Disclosure>

  <Disclosure title="What is TypeScript?">
    <p>
      TypeScript is a strongly typed programming
      language that builds on JavaScript.
    </p>
  </Disclosure>

  <Disclosure title="What is Accessibility?">
    <p>
      Accessibility means designing websites and
      applications that can be used by people with
      different abilities and assistive technologies.
    </p>
  </Disclosure>
</section>
    </main>
  );
}