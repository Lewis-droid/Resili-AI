import torch
import torch.nn as nn
import torch.optim as optim
import os

from src.preprocessing import get_dataloaders
from src.model import DisasterCNN
from src.train import train_model
from src.evaluate import evaluate_model


def main():

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    train_dir = "data/processed/train"
    val_dir = "data/processed/val"
    test_dir = "data/processed/test"

    train_loader, val_loader, test_loader = get_dataloaders(
        train_dir, val_dir, test_dir, batch_size=32
    )

    model = DisasterCNN(num_classes=3)

    criterion = nn.CrossEntropyLoss()
    optimizer = optim.Adam(model.parameters(), lr=0.001)

    train_model(model, train_loader, val_loader,
                criterion, optimizer, device, epochs=10)

    evaluate_model(model, test_loader, device)

    os.makedirs("models", exist_ok=True)
    torch.save(model.state_dict(), "models/disaster_cnn.pth")

    print("Model saved successfully!")


if __name__ == "__main__":
    main()