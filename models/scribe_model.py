import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Embedding, LSTM, Dense, Dropout

class ScribeModel:
    def __init__(self, vocab_size, embedding_dim, max_length):
        self.vocab_size = vocab_size
        self.embedding_dim = embedding_dim
        self.max_length = max_length
        self.model = self.build_model()

    def build_model(self):
        model = Sequential()
        model.add(Embedding(input_dim=self.vocab_size, output_dim=self.embedding_dim, input_length=self.max_length))
        model.add(LSTM(units=128, return_sequences=True))
        model.add(Dropout(0.5))
        model.add(LSTM(units=64))
        model.add(Dropout(0.5))
        model.add(Dense(units=self.vocab_size, activation='softmax'))
        
        model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
        return model

    def train(self, X_train, y_train, epochs=10, batch_size=32):
        self.model.fit(X_train, y_train, epochs=epochs, batch_size=batch_size)

    def predict_next_token(self, input_seq):
        predictions = self.model.predict(input_seq)
        predicted_index = tf.argmax(predictions, axis=-1).numpy()
        return predicted_index

    def generate_text(self, start_sequence, max_length=50):
        generated_text = []
        current_seq = start_sequence
        for _ in range(max_length):
            next_token = self.predict_next_token(current_seq)
            generated_text.append(next_token)
            current_seq = np.zeros((1, self.max_length))
            current_seq[0, :len(start_sequence)] = start_sequence
            current_seq[:, -1] = next_token
        
        return ' '.join(generated_text)