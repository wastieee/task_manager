import { useState } from "react";

export default function TaskForm({ addTask, filterByTag }) {
    const [title, setTitle] = useState("");
    const [tags, setTags] = useState("");
    const [deadline, setDeadline] = useState("");
    const [searchTag, setSearchTag] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if (title.trim() === "") return;

        const tagList = tags
            .split(",")
            .map(t => t.trim())
            .filter(t => t !== "");

        addTask({
            title: title,
            tags: tagList,
            deadline: deadline
        });

        setTitle("");
        setTags("");
        setDeadline("");
    }

    return (
        <div className="task-form">
            <h2>Добавить задачу</h2>

            <textarea
                placeholder="Описание задачи..."
                value={title}
                onChange={function (e) {
                    setTitle(e.target.value);
                }}
            />

            <div className="tag-input">
                <input
                    type="text"
                    placeholder="Теги"
                    value={tags}
                    onChange={function (e) {
                        setTags(e.target.value);
                    }}
                />
            </div>

            <input
                type="date"
                value={deadline}
                onChange={function (e) {
                    setDeadline(e.target.value);
                }}
            />

            <button onClick={handleSubmit}>Добавить</button>

            <div className="search-tags">
                <input
                    type="text"
                    placeholder="Поиск по тегу"
                    value={searchTag}
                    onChange={function (e) {
                        setSearchTag(e.target.value);
                    }}
                />
                <button
                    onClick={function () {
                        filterByTag(searchTag);
                    }}
                >
                    Найти
                </button>
            </div>
        </div>
    );
}
