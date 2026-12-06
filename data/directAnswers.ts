// Question/answer pairs shown on key pages (and in prerendered HTML). Every answer is taken from
// public/content.md or the product data files; do not add claims that aren't in those sources.
import { slugify } from "../utils/urlUtils";
export interface QA { q: string; a: string; link?: { href: string; label: string } }

export const DIRECT_ANSWERS: Record<string, { heading: string; items: QA[] }> = {
  "/products/stability-chambers": {
    heading: "Stability chambers: quick answers",
    items: [
      {
        q: "What temperature and humidity range do Aureole stability chambers cover?",
        a: "The Humidity Chamber and Stability Chamber are specified for 20°C to 60°C and 40% to 95% RH, with accuracy listed as ± 0.3°C / ± 2.0% RH. The Ultra Low Deep Freezer is specified for up to -80°C.",
        link: { href: "/products/humidity-chamber/", label: "Humidity Chamber specifications" },
      },
      {
        q: "Which standards are the photostability chambers designed for?",
        a: "Aureole Photostability Chambers are described as designed in accordance with ICH Q1B guidelines, with light-intensity tracking alongside temperature control.",
        link: { href: "/products/photostability-chamber/", label: "Photostability Chamber" },
      },
      {
        q: "What is the difference between a stand-alone chamber and a walk-in chamber?",
        a: "Stand-alone chambers are reach-in units. Walk-in chambers (humidity, cold, BOD incubator and deep freezer variants) are room-sized units for large-scale storage and testing.",
        link: { href: "/products/walk-in-humidity-chamber/", label: "Walk In Humidity Chamber" },
      },
      {
        q: "Can chambers be monitored with software?",
        a: "Yes. Aureole monitoring software supports 21 CFR Part 11 requirements through access controls, electronic signatures and audit trails, and also offers SCADA integration and SMS/email alerts. 21 CFR Part 11 support is listed as an add-on option on chamber product pages. Compliance of a given installation also depends on how the customer validates and operates it.",
        link: { href: "/software/", label: "Monitoring software" },
      },
      {
        q: "Which chamber should I choose: stability, humidity or BOD incubator?",
        a: "The Stability Chamber and Humidity Chamber both list 20°C to 60°C and 40% to 95% RH; the Stability Chamber is built around long-term pharmaceutical stability studies. The BOD Incubator controls temperature only (10°C to 60°C).",
        link: { href: "/guides/stability-chamber-vs-humidity-chamber-vs-bod-incubator/", label: "Comparison guide" },
      },
      {
        q: "Which temperature and humidity conditions are available?",
        a: "The available conditions depend on the selected model and approved technical specifications. Common pharmaceutical stability testing conditions include 25°C / 60% RH, 30°C / 65% RH, 30°C / 75% RH and 40°C / 75% RH, with other conditions possible on request, subject to technical feasibility. Please confirm your specific requirements with our Technical Department.",
      },
      {
        q: "Is the stability chamber suitable for ICH stability studies?",
        a: "The equipment can be configured for applicable ICH stability study conditions, subject to the approved operating range and customer requirements.",
      },
      {
        q: "What are temperature uniformity and humidity uniformity?",
        a: "Temperature uniformity is the variation in temperature, and humidity uniformity is the variation in relative humidity, at different locations inside the chamber under defined operating conditions.",
      },
      {
        q: "How are temperature and humidity controlled?",
        a: "Temperature is controlled through the control system using temperature sensors, a controller and the heating and cooling arrangements. Humidity is controlled through humidity generation and dehumidification arrangements, with feedback from the humidity sensor.",
      },
      {
        q: "Can temperature and humidity be monitored remotely?",
        a: "Remote monitoring may be available depending on the installed software configuration, communication arrangement and approved project scope.",
      },
    ],
  },
  "/software": {
    heading: "Monitoring software: quick answers",
    items: [
      {
        q: "Which 21 CFR Part 11 features does Aureole software provide?",
        a: "Secure access controls, electronic signatures and audit trails.",
      },
      {
        q: "How are temperature or humidity deviations reported?",
        a: "The software sends automated SMS and email notifications when temperature or humidity deviates.",
      },
      {
        q: "Can several chambers be monitored centrally?",
        a: "Aureole lists SCADA integration for its control systems, and the software supports multi-chamber configuration.",
      },
      {
        q: "Which equipment does the software work with?",
        a: "It is offered with Aureole chambers as an option. Compatibility with other makes has not been stated; contact the team to confirm.",
        link: { href: "/products/stability-chambers/", label: "Aureole stability chambers" },
      },
      {
        q: "What is SISAPP software?",
        a: "SISAPP is a monitoring and data management software used with compatible equipment to monitor, record and review equipment operating parameters and environmental trends through a centralized interface.",
      },
      {
        q: "Can temperature and humidity be monitored through SISAPP?",
        a: "Yes. Compatible equipment parameters can be monitored through SISAPP as per the installed configuration.",
      },
      {
        q: "Does SISAPP provide historical data reports?",
        a: "Yes. Historical data and reports can be reviewed and generated according to the available software functionality and configuration.",
      },
      {
        q: "Does SISAPP have an audit trail, user login and access levels?",
        a: "Yes. Audit trail and user authentication are available as per the implemented software version and approved configuration. User access levels and permissions can be configured according to the available functionality and approved requirements.",
      },
      {
        q: "Can PDF and Excel reports be generated?",
        a: "Report export options depend on the installed SISAPP software version and available reporting functionality.",
      },
      {
        q: "Is automatic data backup available?",
        a: "Data backup facilities depend on the installed system configuration and approved backup procedure.",
      },
      {
        q: "What happens if PLC and software communication is interrupted?",
        a: "The software may temporarily stop receiving live data from the PLC. Check the communication status and system indications, and verify data availability after communication is restored.",
      },
      {
        q: "Can alarm notifications be received remotely?",
        a: "Remote alarm notification facilities, including SMS notifications, depend on the installed communication hardware, software configuration and approved scope.",
      },
      {
        q: "Is SISAPP compliant with 21 CFR Part 11?",
        a: "SISAPP is designed with features that support applicable 21 CFR Part 11 requirements, depending on the implemented system configuration and functionality.",
      },
      {
        q: "Can we identify which user changed equipment settings?",
        a: "User activity tracking and audit trail information can be reviewed where the relevant functionality is implemented and enabled.",
      },
    ],
  },
  "/service": {
    heading: "Service: quick answers",
    items: [
      {
        q: "What does installation support include?",
        a: "On-site set up, calibration and commissioning of walk-in and stand-alone chambers.",
      },
      {
        q: "Does Aureole provide validation support?",
        a: "Yes. Service includes IQ, OQ and PQ execution, multi-point calibration with certification, thermal mapping and re-validation after repair, relocation or upgrade.",
      },
      {
        q: "What does preventive maintenance involve?",
        a: "Maintenance and technical support under AMC / CAMC plans, plus temperature and humidity calibration (NABL-traceable).",
      },
      {
        q: "How do I request service or a quotation?",
        a: "Call +91 86005 22240 or email enquiry@aureolepharmatech.com.",
        link: { href: "/products/", label: "Browse equipment" },
      },
      {
        q: "What types of equipment does Aureole Pharma manufacture?",
        a: "Pharmaceutical and laboratory equipment, including stability chambers, cold chambers, deep freezers, BOD incubators, hot air ovens, vacuum ovens, walk-in humidity chambers and other customized equipment.",
      },
      {
        q: "Can equipment be customized?",
        a: "Yes. Equipment can be customized based on the customer's approved technical requirements, application, capacity, operating conditions and project specifications, subject to technical feasibility. Different capacities and configurations are available depending on the model.",
      },
      {
        q: "What is the delivery time?",
        a: "It depends on the model, capacity, customization and order specifications. The confirmed delivery timeline is communicated during order processing.",
      },
      {
        q: "Is operational training provided?",
        a: "Yes. Operation and basic maintenance training can be provided to designated customer personnel during or after installation and commissioning, as per the agreed scope.",
      },
      {
        q: "What is the warranty period?",
        a: "The warranty period and coverage are as specified in the approved quotation, purchase order or warranty terms.",
      },
      {
        q: "Is an operation and maintenance manual provided?",
        a: "Yes. The applicable operation and maintenance documentation is provided as per the agreed documentation scope.",
      },
      {
        q: "What site requirements are needed before installation?",
        a: "Adequate installation space, proper electrical supply, required utilities, ventilation, access for equipment movement and the other requirements in the pre-installation checklist. A pre-installation assessment helps verify site readiness and avoid delays.",
      },
      {
        q: "How long does installation and commissioning take?",
        a: "The duration depends on equipment size, configuration, site readiness and installation complexity.",
      },
      {
        q: "Does Aureole provide calibration, mapping and certificates?",
        a: "Yes. Calibration services, temperature and humidity mapping and calibration certificates can be provided as per the agreed scope and applicable protocol. Instrument traceability and accreditation details can be confirmed through the applicable instrument certificates and service documentation.",
      },
      {
        q: "What is the recommended calibration frequency?",
        a: "The customer should establish it based on equipment usage, risk assessment, internal quality procedures and applicable regulatory requirements.",
      },
      {
        q: "Are spare parts available after the warranty period?",
        a: "Yes. Spare parts support is provided after the warranty period, subject to availability and equipment model requirements.",
      },
      {
        q: "How can I raise a service request?",
        a: "Contact the Service Department through the official service co-ordinator channels and provide the equipment details, serial number, location and issue description.",
      },
      {
        q: "Is remote technical support available?",
        a: "Yes, wherever technically feasible, to help resolve operational, technical and software issues.",
      },
    ],
  },
  "/guides/stability-chamber-vs-humidity-chamber-vs-bod-incubator": {
    heading: "Chamber comparison: quick answers",
    items: [
      {
        q: "What is the difference between a stability chamber and a humidity chamber?",
        a: "On Aureole's product pages both list 20°C to 60°C and 40% to 95% RH. The Stability Chamber is built around long-term stability studies of pharmaceutical products; the Humidity Chamber is described for temperature and humidity testing across several industries.",
        link: { href: "/products/stability-chambers/", label: "Stability Chamber" },
      },
      {
        q: "Does a BOD incubator control humidity?",
        a: "The BOD Incubator is specified for temperature only: 10°C to 60°C with ± 0.5°C accuracy. For controlled humidity (40% to 95% RH) choose a Stability Chamber or Humidity Chamber.",
        link: { href: "/products/bod-incubator/", label: "BOD Incubator" },
      },
      {
        q: "Which Aureole chamber is listed for 25°C/60% RH and 30°C/75% RH conditions?",
        a: "The Humidity Chamber is listed as suitable for 25°C & 60% RH, 30°C & 65% RH, 40°C & 75% RH and 30°C & 75% RH. Light exposure studies use the Photostability Chamber, designed in accordance with ICH Q1B.",
        link: { href: "/products/humidity-chamber/", label: "Humidity Chamber" },
      },
      {
        q: "Is 21 CFR Part 11 support available?",
        a: "Yes, as an add-on option on all three. Aureole monitoring software supports Part 11 requirements through access controls, electronic signatures and audit trails; compliance of an installation also depends on how the customer validates and operates it.",
        link: { href: "/software/", label: "Monitoring software" },
      },
      {
        q: "Where are these chambers made and do you export?",
        a: "They are made in Nashik, India, and supplied in India and to 15+ countries.",
      },
    ],
  },
  [`/products/${slugify("Cold Chamber")}`]: {
    heading: "Cold chamber: quick answers",
    items: [
      {
        q: "What is the operating temperature range?",
        a: "It depends on the equipment model and approved technical specifications.",
      },
      {
        q: "Can the cold chamber maintain temperature continuously?",
        a: "Yes. It is designed to maintain the specified temperature continuously under normal operating conditions and with proper maintenance.",
      },
      {
        q: "Is a high-temperature alarm available?",
        a: "Yes, as per the installed control system and approved configuration.",
      },
      {
        q: "What happens during a power failure?",
        a: "The refrigeration system and associated equipment may stop operating. Temperature recovery after power is restored depends on the chamber load, insulation, ambient conditions and equipment configuration. Alarm backup depends on the installed arrangement.",
      },
    ],
  },
  [`/products/${slugify("Walk In Cold Chamber")}`]: {
    heading: "Walk-in cold chamber: quick answers",
    items: [
      {
        q: "What is the operating temperature range?",
        a: "It depends on the equipment model and approved technical specifications.",
      },
      {
        q: "Can the cold chamber maintain temperature continuously?",
        a: "Yes. It is designed to maintain the specified temperature continuously under normal operating conditions and with proper maintenance.",
      },
      {
        q: "Is a high-temperature alarm available?",
        a: "Yes, as per the installed control system and approved configuration.",
      },
      {
        q: "What happens during a power failure?",
        a: "The refrigeration system and associated equipment may stop operating. Temperature recovery after power is restored depends on the chamber load, insulation, ambient conditions and equipment configuration. Alarm backup depends on the installed arrangement.",
      },
    ],
  },
  [`/products/${slugify("Deep Freezer (upto -20°C / upto -40°C)")}`]: {
    heading: "Deep freezer: quick answers",
    items: [
      {
        q: "What temperature ranges are available?",
        a: "Ranges depend on the model, from the standard deep freezers to the -80°C ultra low model, subject to the selected equipment specification.",
      },
      {
        q: "Is a continuous temperature display available?",
        a: "Yes. The current chamber temperature can be displayed on the installed controller or HMI.",
      },
      {
        q: "Does the deep freezer have a temperature alarm?",
        a: "Alarm functionality can be provided to indicate abnormal high or low temperature, depending on the equipment configuration.",
      },
      {
        q: "How often should the condenser be cleaned?",
        a: "At regular intervals based on operating conditions, environmental dust levels and the preventive maintenance schedule.",
      },
      {
        q: "What if the deep freezer is not reaching the set temperature?",
        a: "Check the door closure, loading condition, ambient temperature, condenser cleanliness and alarm indications. If the issue continues, contact our Service Department.",
      },
    ],
  },
  [`/products/${slugify("Ultra Low Deep Freezer (-80°C)")}`]: {
    heading: "Ultra low deep freezer: quick answers",
    items: [
      {
        q: "What temperature ranges are available?",
        a: "Ranges depend on the model, from the standard deep freezers to the -80°C ultra low model, subject to the selected equipment specification.",
      },
      {
        q: "Is a continuous temperature display available?",
        a: "Yes. The current chamber temperature can be displayed on the installed controller or HMI.",
      },
      {
        q: "Does the deep freezer have a temperature alarm?",
        a: "Alarm functionality can be provided to indicate abnormal high or low temperature, depending on the equipment configuration.",
      },
      {
        q: "How often should the condenser be cleaned?",
        a: "At regular intervals based on operating conditions, environmental dust levels and the preventive maintenance schedule.",
      },
      {
        q: "What if the deep freezer is not reaching the set temperature?",
        a: "Check the door closure, loading condition, ambient temperature, condenser cleanliness and alarm indications. If the issue continues, contact our Service Department.",
      },
    ],
  },
  [`/products/${slugify("Walk In Deep Freezer")}`]: {
    heading: "Walk-in deep freezer: quick answers",
    items: [
      {
        q: "What temperature ranges are available?",
        a: "Ranges depend on the model, from the standard deep freezers to the -80°C ultra low model, subject to the selected equipment specification.",
      },
      {
        q: "Is a continuous temperature display available?",
        a: "Yes. The current chamber temperature can be displayed on the installed controller or HMI.",
      },
      {
        q: "Does the deep freezer have a temperature alarm?",
        a: "Alarm functionality can be provided to indicate abnormal high or low temperature, depending on the equipment configuration.",
      },
      {
        q: "How often should the condenser be cleaned?",
        a: "At regular intervals based on operating conditions, environmental dust levels and the preventive maintenance schedule.",
      },
      {
        q: "What if the deep freezer is not reaching the set temperature?",
        a: "Check the door closure, loading condition, ambient temperature, condenser cleanliness and alarm indications. If the issue continues, contact our Service Department.",
      },
    ],
  },
  [`/products/${slugify("BOD Incubator")}`]: {
    heading: "BOD incubator: quick answers",
    items: [
      {
        q: "Is an over-temperature safety arrangement available?",
        a: "Yes, it can be provided as per the approved equipment configuration.",
      },
    ],
  },
  [`/products/${slugify("Walk In BOD Incubator")}`]: {
    heading: "Walk-in BOD incubator: quick answers",
    items: [
      {
        q: "Is an over-temperature safety arrangement available?",
        a: "Yes, it can be provided as per the approved equipment configuration.",
      },
    ],
  },
  [`/products/${slugify("Hot Air Oven")}`]: {
    heading: "Hot air oven: quick answers",
    items: [
      {
        q: "What is a hot air oven used for?",
        a: "Drying, heating and other laboratory processes that need controlled hot air temperature conditions.",
      },
      {
        q: "What is the maximum operating temperature?",
        a: "It depends on the equipment model and approved technical specifications.",
      },
      {
        q: "What is the difference between forced and natural air circulation?",
        a: "Forced air circulation uses a blower or fan to distribute hot air inside the chamber, whereas natural circulation relies on natural air movement.",
      },
      {
        q: "Is temperature uniformity guaranteed?",
        a: "Uniformity is established according to the approved equipment specifications and applicable testing conditions. Actual performance should be verified through temperature mapping.",
      },
    ],
  },
  [`/products/${slugify("Vacuum Oven")}`]: {
    heading: "Vacuum oven: quick answers",
    items: [
      {
        q: "What is the maximum vacuum level achievable?",
        a: "It depends on the oven design, vacuum pump capacity, chamber volume, sealing arrangement and operating conditions.",
      },
      {
        q: "Can temperature and vacuum pressure be controlled independently?",
        a: "That depends on the selected model and approved control configuration.",
      },
    ],
  },
  [`/products/${slugify("Walk In Humidity Chamber")}`]: {
    heading: "Walk-in humidity chamber: quick answers",
    items: [
      {
        q: "Can the chamber be customized in size?",
        a: "Yes. Dimensions and capacity can be customized based on the available installation area and customer requirements, subject to technical feasibility.",
      },
      {
        q: "How are temperature and humidity uniformity maintained?",
        a: "Through the chamber's air circulation arrangement, the temperature and humidity control system, and appropriate equipment design.",
      },
      {
        q: "Is an emergency alarm available?",
        a: "Alarm facilities depend on the approved system configuration. Available alarm functions can be reviewed during technical discussions.",
      },
    ],
  },
};
