import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

describe("Portfolio SPA", () => {
  // Test 1: Header renders
  test("renders the header", () => {
    render(<App />);
    expect(screen.getByText(/My Portfolio/i)).toBeInTheDocument();
    expect(screen.getByText(/Showcasing my projects/i)).toBeInTheDocument();
  });

  // Test 2: Add project functionality
  test("adds a new project via the form", () => {
    render(<App />);
    
    const nameInput = screen.getByPlaceholderText(/Project Name/i);
    const descInput = screen.getByPlaceholderText(/Description/i);
    const button = screen.getByText(/Add Project/i);

    fireEvent.change(nameInput, { target: { value: "Test Project" } });
    fireEvent.change(descInput, { target: { value: "This is a test" } });
    fireEvent.click(button);

    expect(screen.getByText(/Test Project/i)).toBeInTheDocument();
    expect(screen.getByText(/This is a test/i)).toBeInTheDocument();
  });

  // Test 3: Search / filter functionality
  test("search filters projects", () => {
    render(<App />);

    const nameInput = screen.getByPlaceholderText(/Project Name/i);
    const descInput = screen.getByPlaceholderText(/Description/i);
    const addButton = screen.getByText(/Add Project/i);

    // Add two projects
    fireEvent.change(nameInput, { target: { value: "Alpha" } });
    fireEvent.change(descInput, { target: { value: "First" } });
    fireEvent.click(addButton);

    fireEvent.change(nameInput, { target: { value: "Beta" } });
    fireEvent.change(descInput, { target: { value: "Second" } });
    fireEvent.click(addButton);

    const searchInput = screen.getByPlaceholderText(/Search projects/i);
    fireEvent.change(searchInput, { target: { value: "Alpha" } });

    // Only Alpha should appear
    expect(screen.getByText(/Alpha/i)).toBeInTheDocument();
    expect(screen.queryByText(/Beta/i)).not.toBeInTheDocument();
  });

  // Test 4: Project cards render correctly
  test("renders project cards correctly", () => {
    render(<App />);
    const defaultProject = screen.getByText(/Portfolio SPA/i);
    expect(defaultProject).toBeInTheDocument();
  });

  // Test 5: Optional - check project link works
  test("project link renders if provided", () => {
    render(<App />);
    const nameInput = screen.getByPlaceholderText(/Project Name/i);
    const descInput = screen.getByPlaceholderText(/Description/i);
    const linkInput = screen.getByPlaceholderText(/Link \(optional\)/i);
    const button = screen.getByText(/Add Project/i);

    fireEvent.change(nameInput, { target: { value: "Linked Project" } });
    fireEvent.change(descInput, { target: { value: "With link" } });
    fireEvent.change(linkInput, { target: { value: "https://example.com" } });
    fireEvent.click(button);

    const link = screen.getByText(/View Project/i);
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "https://example.com");
  });
});
