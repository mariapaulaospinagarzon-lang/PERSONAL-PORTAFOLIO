def generate_fibonacci(n):
    """
    Generates the first n terms of the Fibonacci sequence.
    """
    if n <= 0:
        return []
    
    sequence = []
    a, b = 0, 1
    for _ in range(n):
        sequence.append(a)
        a, b = b, a + b
    return sequence

if __name__ == "__main__":
    try:
        n_terms = int(input("Enter the number of terms to generate: "))
        if n_terms < 0:
            print("Please enter a positive number.")
        else:
            result = generate_fibonacci(n_terms)
            print(f"Fibonacci Sequence ({n_terms} terms):")
            print(result)
    except ValueError:
        print("Invalid input. Please enter an integer.")
