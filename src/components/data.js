const accordionData=[
  {
    "id": "1",
    "question": "What is an accordion component?",
    "answer": "An accordion is a vertically stacked list of items, such as labels or thumbnails. Each item can be 'expanded' or 'collapsed' to reveal the content associated with that item."
  },
  {
    "id": "2",
    "question": "How do I render this data in a UI?",
    "answer": "You can iterate or loop through this array using your preferred frontend framework (like React, Vue, or Angular). For each object, render a button for the question and a hidden div for the answer that toggles visibility on click."
  },
  {
    "id": "3",
    "question": "Can multiple accordion panels be open at the same time?",
    "answer": "That depends on your implementation! You can build your accordion to allow multiple panels to remain open, or you can restrict it so that opening a new panel automatically closes the others."
  },
  {
    "id": "4",
    "question": "Are accordions accessible?",
    "answer": "They can be, provided you use the correct ARIA attributes. You should use `aria-expanded` on the button that toggles the panel, and `aria-controls` to link the button to the panel's ID."
  },
  {
    "id": "5",
    "question": "What is the best use case for an accordion?",
    "answer": "Accordions are best used when you have a lot of content that can be grouped into distinct sections, such as a Frequently Asked Questions (FAQ) page, allowing users to scan topics quickly without excessive scrolling."
  }
]
export default accordionData;