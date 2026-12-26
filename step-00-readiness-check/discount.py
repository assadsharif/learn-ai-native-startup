import numbers


def calculate_discount(price, discount_percent):
    """Return the price after applying discount_percent (0-100).

    Raises ValueError if price is not a number greater than zero, or if
    discount_percent is not a number between 0 and 100 (inclusive).
    """
    if isinstance(price, bool) or not isinstance(price, numbers.Real):
        raise ValueError("price must be a number")
    if isinstance(discount_percent, bool) or not isinstance(discount_percent, numbers.Real):
        raise ValueError("discount_percent must be a number")
    if price <= 0:
        raise ValueError("price must be greater than zero")
    if not 0 <= discount_percent <= 100:
        raise ValueError("discount_percent must be between 0 and 100")

    return price * (100 - discount_percent) / 100
