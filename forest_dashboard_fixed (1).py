import argparse
import csv
import json
from pathlib import Path

YEARS = [1990, 2000, 2010, 2015, 2020]


def _normalize_text(value):
    if value is None:
        return ''
    return str(value).strip().replace('\u2026', '...')


def _to_float(value):
    text = _normalize_text(value).replace(',', '')
    if text in ('', '...', 'NA', 'N/A', 'null'):
        return None
    try:
        return float(text)
    except ValueError:
        return None


def _find_column(headers, candidates):
    header_map = {h.lower().replace('\n', ' '): h for h in headers}
    for key, original in header_map.items():
        if any(token in key for token in candidates):
            return original
    return None


def _find_country_column(headers):
    normalized = [(header, header.lower().replace('\n', ' ')) for header in headers]

    for original, key in normalized:
        if 'country and area' in key:
            return original

    for original, key in normalized:
        if 'country' in key and 'id' not in key:
            return original

    return None


def _load_forest_rows(dataset_path):
    with dataset_path.open('r', encoding='utf-8-sig', newline='') as handle:
        reader = csv.DictReader(handle)
        headers = reader.fieldnames or []

        country_col = _find_country_column(headers)
        proportion_col = _find_column(headers, ['proportion of (%)', 'proportion'])

        year_cols = {}
        for year in YEARS:
            col = _find_column(headers, [f'forest area, {year}', f'forest_area_{year}'])
            if col:
                year_cols[year] = col

        if not country_col or len(year_cols) != len(YEARS):
            raise RuntimeError('Unable to detect required forest dataset columns.')

        rows = []
        for row in reader:
            country = _normalize_text(row.get(country_col))
            if not country or country.upper() == 'WORLD':
                continue

            values = [_to_float(row.get(year_cols[year])) for year in YEARS]
            if not any(v is not None for v in values):
                continue

            # Use 0 for missing year values so frontend charts remain consistent.
            safe_values = [float(v) if v is not None else 0.0 for v in values]
            proportion = _to_float(row.get(proportion_col)) if proportion_col else None

            rows.append({
                'country': country,
                'values': safe_values,
                'proportion': round(proportion, 2) if proportion is not None else None,
            })

        return rows


def build_dashboard_payload(dataset_path):
    raw = _load_forest_rows(dataset_path)
    total_2020 = round(sum(item['values'][4] for item in raw))
    total_1990 = round(sum(item['values'][0] for item in raw))

    return {
        'years': YEARS,
        'data': raw,
        'meta': {
            'countries': len(raw),
            'totalForest1990': total_1990,
            'totalForest2020': total_2020,
            'netGlobal': total_2020 - total_1990,
            'source': 'FAO Forest Area dataset',
        },
    }


def run_json_mode(dataset_path):
    payload = build_dashboard_payload(dataset_path)
    print(json.dumps(payload, ensure_ascii=False))


def run_preview_mode(dataset_path):
    payload = build_dashboard_payload(dataset_path)
    print('Forest dashboard preprocessing completed.')
    print(f"Countries: {payload['meta']['countries']}")
    print(f"Total Forest 2020: {payload['meta']['totalForest2020']}")
    print("Run with '--json' to emit API payload.")


def main():
    parser = argparse.ArgumentParser(description='Forest dashboard data preprocessor')
    parser.add_argument('--json', action='store_true', help='Print JSON payload for backend API')
    parser.add_argument(
        '--dataset',
        default='Data_set/Forest Area.csv',
        help='Path to forest area CSV file',
    )
    args = parser.parse_args()

    dataset_path = Path(args.dataset)
    if not dataset_path.exists():
        raise FileNotFoundError(f'Dataset not found: {dataset_path}')

    if args.json:
        run_json_mode(dataset_path)
    else:
        run_preview_mode(dataset_path)


if __name__ == '__main__':
    main()
