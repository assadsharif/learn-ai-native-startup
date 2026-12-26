import pytest
from discount import calculate_discount


def test_calculates_discount():
    assert calculate_discount(100, 20) == 80


def test_zero_discount():
    assert calculate_discount(100, 0) == 100


def test_rejects_invalid_discount():
    with pytest.raises(ValueError):
        calculate_discount(100, 120)
