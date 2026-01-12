from flask import Flask, jsonify, request
import requests
import os

app = Flask(__name__)

RAPIDAPI_HOST = "skyscanner-api-scraper-example.p.rapidapi.com"
RAPIDAPI_KEY = os.environ.get("RAPIDAPI_KEY", "YOUR_RAPIDAPI_KEY_HERE")

FLIGHT_API_BASE_URL = f"https://{RAPIDAPI_HOST}"



def call_flight_api(endpoint, method='GET', data=None, params=None):

    headers = {

        "X-RapidAPI-Key": RAPIDAPI_KEY,
        "X-RapidAPI-Host": RAPIDAPI_HOST,
        "Content-Type": "application/json"
    }

    url = f"{FLIGHT_API_BASE_URL}{endpoint}"

    try:
        if method == 'GET':
            response = requests.get(url, headers=headers, params=params, timeout=30)
        elif method == 'POST':

            response = requests.post(url, headers=headers, json=data, timeout=30)

        response.raise_for_status()
        return response.json(), 200
    except requests.exceptions.RequestException as e:

        error_details = str(e)
        if hasattr(e.response, 'text'):
            error_details += f" | Response Body: {e.response.text}"
        return {"error": "External API call failed", "details": error_details}, 500


@app.route('/', methods=['GET'])
def home():
    return jsonify({"message": "Skyscanner Flight Search Prototype (Flask) is running."}), 200



@app.route('/flights/search', methods=['GET'])
def search_flights():
    """
    Searches for one-way flights using Skyscanner-style parameters.
    """
    origin = request.args.get('origin')
    destination = request.args.get('destination')
    date = request.args.get('date')

    if not all([origin, destination, date]):
        return jsonify(
            {"error": "Missing required parameters: origin (IATA), destination (IATA), and date (YYYY-MM-DD)."}), 400

    market = request.args.get('market', 'US')
    locale = request.args.get('locale', 'en-US')
    currency = request.args.get('currency', 'USD')
    adults = request.args.get('adults', 1)


    flight_api_params = {
        "placeIdFrom": origin,
        "placeIdTo": destination,
        "departDate": date,
        "market": market,
        "locale": locale,
        "currency": currency,
        "adults": adults,

    }


    endpoint = "/web/flights/search-one-way"


    external_data, status_code = call_flight_api(endpoint, method='GET', params=flight_api_params)

    if status_code != 200:

        return jsonify(external_data), status_code


    simplified_response = {
        "status": "success",
        "search_parameters": flight_api_params,
        "message": "Results retrieved from Skyscanner API (or API scraper). Note that real response parsing is needed.",
        "raw_external_data_snippet": "..."

    }


    if isinstance(external_data, dict):
        simplified_response['raw_external_data_snippet'] = {
            'context_status': external_data.get('data', {}).get('context', {}).get('status', 'N/A'),
            'itineraries_count': len(external_data.get('data', {}).get('itineraries', {}).get('results', []))
        }

    return jsonify(simplified_response), 200



@app.route('/flights/book', methods=['POST'])
def book_flight():

    booking_data = request.get_json()

    if not booking_data:
        return jsonify({"error": "Missing JSON request body."}), 400

    required_fields = ['flight_id', 'traveller_name', 'email']
    if not all(field in booking_data for field in required_fields):
        return jsonify({"error": f"Missing required fields: {', '.join(required_fields)}"}), 400


    endpoint = "/flights/booking-mock"


    external_data, status_code = call_flight_api(endpoint, method='POST', data=booking_data)

    if status_code == 200:
        return jsonify({
            "status": "success",
            "message": "Flight booking successful (mock response - actual booking redirection required for Skyscanner).",
            "confirmation_id": "CONF-SKYS-456",
            "booking_details": booking_data
        }), 201
    else:
        return jsonify({
            "status": "error",
            "message": "Booking failed (External API call failed or Booking not supported by search API).",
            "details": external_data.get('details', 'Unknown error.')
        }), status_code


if __name__ == '__main__':
    app.run(debug=True)
