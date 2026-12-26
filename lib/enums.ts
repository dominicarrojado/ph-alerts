export enum Routes {
  Home = "/",
  Subscribe = "/subscribe/",
  Settings = "/settings/",
  About = "/about/",
  HowItWorks = "/how-it-works/",
  TravelCategory = "/categories/travel/",
  ExamResultsCategory = "/categories/exam-results/",
  CebuPacificFlights = "/topics/cebu-pacific-flights/",
  JetstarFlights = "/topics/jetstar-flights/",
  TravelokaTravelDeals = "/topics/traveloka-travel-deals/",
  PhilippineAirlinesTravelDeals = "/topics/philippine-airlines-travel-deals/",
  PrcExamResults = "/topics/prc-exam-results/",
  TripComTravelDeals = "/topics/trip-com-travel-deals/",
}

export enum FetchStatus {
  Idle = "idle",
  Loading = "loading",
  Success = "success",
  NotFound = "not-found",
  Failure = "failure",
}

export enum ApiEndpoint {
  SubscriptionRequests = "/subscription-requests",
  SubscriptionRequestVerify = "/subscription-requests/:id/verify",
  SubscriptionLinkEmail = "/subscriptions/link-email",
  SubscriptionTopics = "/subscriptions/:id/topics",
  JapanVisaLastSlotsInfo = "/japan-visa-checker/last-available-slots-info",
  FixedDepositRatesInfo = "/deposit-rates-checker/deposit-rates-info",
  FlightsInfo = "/flight-checker/flights-info",
  CoeBiddingsInfo = "/coe-checker/biddings-info",
  TravelDealsInfo = "/travel-deals-checker/travel-deals-info",
  PrcResultsInfo = "/prc-results-checker/prc-results-info",
}

export enum SubscriptionTopic {
  FlightsCebuPacific = "flights-cebu-pacific",
  FlightsJetstarPh = "flights-jetstar-ph",
  TravelDealsTripComPh = "travel-deals-trip.com-ph",
  TravelDealsTravelokaPh = "travel-deals-traveloka-ph",
  TravelDealsPhilippineAirlines = "travel-deals-philippine-airlines",
  PrcResults = "prc-results",
  FeaturesPhAlerts = "features-ph-alerts",
}

export enum GoogleAnalyticsEvent {
  SUBSCRIBE_FORM_SUBMIT = "subscribe_form_submit",
  UNSUBSCRIBE_FORM_SUBMIT = "unsubscribe_form_submit",
  TOPIC_CLICK = "topic_click",
  TOAST_OPEN = "toast_open",
  TOAST_CLOSE = "toast_close",
  TOAST_CLICK = "toast_click",
}

export enum FlightAirline {
  CEBU_PACIFIC = "cebu-pacific",
  JETSTAR = "jetstar-ph",
}

export enum TravelDealsService {
  TRAVELOKA_PH = "traveloka-ph",
  PHILIPPINE_AIRLINES = "philippine-airlines",
  TRIP_COM_PH = "trip.com-ph",
}

export enum Currency {
  SGD = "SGD",
  PHP = "PHP",
}

export enum TelegramChannel {
  CebuPacificFlights = "PHAlertsCebuPacificFlights",
}

export enum TopicTitle {
  CebuPacificFlights = "✈️ Flight Prices (Cebu Pacific)",
}
