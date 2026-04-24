from flask import Flask, render_template
from datetime import datetime

app = Flask(__name__)

# Dummy data for the conference
CONFERENCE_INFO = {
    'name': 'Google Cloud Tech Summit 2026',
    'date': 'October 15, 2026',
    'location': 'Moscone Center, San Francisco, CA',
    'description': 'A 1-day deep dive into the latest innovations in Google Cloud Technologies.'
}

TALKS = [
    {
        'id': 'T01',
        'title': 'Keynote: The Future of Google Cloud',
        'time': '09:00 - 10:00',
        'category': 'General',
        'description': 'An overview of the new announcements and vision for GCP in the coming years.',
        'is_break': False,
        'speakers': [
            {'first_name': 'Sundar', 'last_name': 'Pichai', 'linkedin': 'https://www.linkedin.com/in/sundarpichai'}
        ]
    },
    {
        'id': 'T02',
        'title': 'Serverless architectures with Cloud Run',
        'time': '10:00 - 11:00',
        'category': 'Compute',
        'description': 'Learn how to build and deploy scalable containerized applications without managing infrastructure.',
        'is_break': False,
        'speakers': [
            {'first_name': 'Kelsey', 'last_name': 'Hightower', 'linkedin': 'https://www.linkedin.com/in/kelseyhightower'},
            {'first_name': 'Steren', 'last_name': 'Giannini', 'linkedin': 'https://www.linkedin.com/in/steren'}
        ]
    },
    {
        'id': 'T03',
        'title': 'Mastering BigQuery for Petabyte-Scale Analytics',
        'time': '11:00 - 12:00',
        'category': 'Data & AI',
        'description': 'Deep dive into BigQuery optimization, partitioned tables, and the new ML capabilities.',
        'is_break': False,
        'speakers': [
            {'first_name': 'Felipe', 'last_name': 'Hoffa', 'linkedin': 'https://www.linkedin.com/in/felipehoffa'}
        ]
    },
    {
        'id': 'LUNCH',
        'title': 'Lunch Break & Networking',
        'time': '12:00 - 13:00',
        'category': 'Break',
        'description': 'Enjoy a catered lunch and network with other cloud professionals.',
        'is_break': True,
        'speakers': []
    },
    {
        'id': 'T04',
        'title': 'Scaling with Google Kubernetes Engine (GKE)',
        'time': '13:00 - 14:00',
        'category': 'Compute',
        'description': 'Best practices for managing production workloads on GKE, including Autopilot mode.',
        'is_break': False,
        'speakers': [
            {'first_name': 'Chen', 'last_name': 'Goldberg', 'linkedin': 'https://www.linkedin.com/in/chengoldberg'}
        ]
    },
    {
        'id': 'T05',
        'title': 'Applied GenAI with Vertex AI',
        'time': '14:00 - 15:00',
        'category': 'Data & AI',
        'description': 'How to build, tune, and deploy generative AI models using the Vertex AI platform.',
        'is_break': False,
        'speakers': [
            {'first_name': 'Jeff', 'last_name': 'Dean', 'linkedin': 'https://www.linkedin.com/in/jeff-dean'},
            {'first_name': 'Priyanka', 'last_name': 'Vergadia', 'linkedin': 'https://www.linkedin.com/in/pvergadia'}
        ]
    },
    {
        'id': 'T06',
        'title': 'Securing Cloud Workloads: BeyondCorp and Beyond',
        'time': '15:00 - 16:00',
        'category': 'Security',
        'description': 'Implementing zero-trust security models and utilizing Cloud Armor to protect your apps.',
        'is_break': False,
        'speakers': [
            {'first_name': 'Phil', 'last_name': 'Venables', 'linkedin': 'https://www.linkedin.com/in/philvenables'}
        ]
    },
    {
        'id': 'T07',
        'title': 'Cloud Spanner: Global Consistency at Scale',
        'time': '16:00 - 17:00',
        'category': 'Database',
        'description': 'Understanding the magic behind Spanner and when to choose it over traditional relational databases.',
        'is_break': False,
        'speakers': [
            {'first_name': 'Eric', 'last_name': 'Brewer', 'linkedin': 'https://www.linkedin.com/in/eric-brewer'}
        ]
    },
    {
        'id': 'T08',
        'title': 'DevOps and SRE Culture on GCP',
        'time': '17:00 - 18:00',
        'category': 'General',
        'description': 'Adopting Site Reliability Engineering practices using Google Cloud Observability tools.',
        'is_break': False,
        'speakers': [
            {'first_name': 'Niall', 'last_name': 'Murphy', 'linkedin': 'https://www.linkedin.com/in/niallm'}
        ]
    }
]

@app.route('/')
def index():
    return render_template('index.html', conf=CONFERENCE_INFO, talks=TALKS)

if __name__ == '__main__':
    app.run(debug=True, port=5001)
