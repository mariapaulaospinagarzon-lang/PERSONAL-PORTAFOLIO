import math

def is_perfect_square(x):
    s = int(math.sqrt(x))
    return s*s == x

def is_fibonacci(n):
    # A number is Fibonacci if and only if one or both of (5*n^2 + 4) or (5*n^2 – 4) is a perfect square
    return is_perfect_square(5*n*n + 4) or is_perfect_square(5*n*n - 4)

def get_fibonacci_position(n):
    if not is_fibonacci(n):
        return None
    
    if n == 0: return 0
    if n == 1: return 1 # Can be 1 or 2, we'll return the first occurrence
    
    a, b = 0, 1
    pos = 0
    while a < n:
        a, b = b, a + b
        pos += 1
    return pos

if __name__ == "__main__":
    try:
        num = int(input("Enter a number to check: "))
        if is_fibonacci(num):
            position = get_fibonacci_position(num)
            print(f"Yes! {num} is at position {position} in the Fibonacci sequence.")
        else:
            print(f"No, {num} is not in the Fibonacci sequence.")
    except ValueError:
        print("Please enter a valid integer.")
