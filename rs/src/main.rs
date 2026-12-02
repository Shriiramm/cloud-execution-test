use serde::{Deserialize, Serialize};

#[derive(Debug, Deserialize, Serialize, PartialEq)]
pub struct Measurement {
    pub name: String,
    pub unit: String,
    pub samples: Vec<f64>,
}

pub fn parse(json: &str) -> serde_json::Result<Measurement> {
    serde_json::from_str(json)
}

const DOC: &str = r#"{ "name": "latency", "unit": "ms", "samples": [12.5, 9.0, 15.25] }"#;

fn main() {
    let m = parse(DOC).expect("valid JSON");
    let mean = m.samples.iter().sum::<f64>() / m.samples.len() as f64;
    println!("{} ({}): {} samples, mean {:.3}", m.name, m.unit, m.samples.len(), mean);
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_document_into_struct() {
        let m = parse(DOC).unwrap();
        assert_eq!(
            m,
            Measurement {
                name: "latency".into(),
                unit: "ms".into(),
                samples: vec![12.5, 9.0, 15.25],
            }
        );
        assert!(parse(r#"{ "name": 1 }"#).is_err());
    }
}
