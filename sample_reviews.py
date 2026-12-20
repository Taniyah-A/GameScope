# This file writes a subset of 15,000 reviews from the Kaggle Amazon Game Review dataset, which has over 2 million reviews. 
# The link to dataset is https://www.kaggle.com/datasets/aqibrehmanpirzada/video-games-reviews
import json

input_file = 'Video_Games.json'
output_file = 'sampled_game_reviews.jsonl'

sample_size = 15000

current_samples = 0
line_count = 0

print(f"Starting to process '{input_file}'...")

with open(input_file, 'r', encoding='utf-8') as infile, \
    open(output_file, 'w', encoding='utf-8') as outfile:

    for line in infile:
        line_count += 1

        if current_samples >= sample_size:
            print(f"Collected {sample_size} reviews. Stopping processing.")
            break
    
        try:
            review = json.loads(line)
            outfile.write(json.dumps(review) + '\n')
            current_samples += 1
        
        except json.JSONDecodeError as e:
            print(f"Warning: Could not decode JSON on line {line_count}: {e}. Skipping this line.")
            continue


print(f"\nProcessing complete!")
print(f"Successfully sampled {current_samples} reviews.")
print(f"Your sampled data is saved to '{output_file}'")