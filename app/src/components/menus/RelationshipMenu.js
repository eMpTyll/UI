import React from "react";
import { inject, observer } from "mobx-react";
import Panel from "../ui/panel/Panel";
import relationshipMenuStyle from './relationship-menu.scss';

@inject("store")
@observer
export default class RelationshipMenu extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            searchTerm: ""
        };

        this.handleSearchChange = this.handleSearchChange.bind(this);
        this.handleAddRelationship = this.handleAddRelationship.bind(this);
    }

    handleAddRelationship(sourceType, relationshipType, targetType, subTarget) {
        if (this.props.onAddRelationship) {
            this.props.onAddRelationship(sourceType, relationshipType, targetType, subTarget);
        } else {
            console.warn("No onAddRelationship handler provided to RelationshipMenu");
        }
    }

    handleSearchChange(event) {
        this.setState({ searchTerm: event.target.value.toLowerCase() });
    }

    render() {
        const { objects, show, onClickHideHandler } = this.props;
        const { searchTerm } = this.state;

        return (
            <Panel show={show} onClickHideHandler={onClickHideHandler}>
                <div className="relationship-menu">
                    <div className="header">
                        <h2>Relationship Matrix</h2>
                        <i className="material-icons close-btn" onClick={onClickHideHandler}>close</i>
                    </div>

                    <div className="search-bar">
                        <input
                            type="text"
                            placeholder="Filter (Source, Target, Type)..."
                            onChange={this.handleSearchChange}
                            className="search-input"
                        />
                    </div>

                    <div className="relationship-content">
                        <table className="relationship-table">
                            <thead>
                                <tr>
                                    <th>Source</th>
                                    <th>Relationship</th>
                                    <th>Target</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {objects.map(obj => {
                                    if (obj.relationships) {
                                        return obj.relationships.map((rel, i) => {
                                            const sourceName = obj.properties.type.enum[0];
                                            const targetName = rel.target;
                                            const relType = rel.type;

                                            if (
                                                searchTerm &&
                                                !sourceName.includes(searchTerm) &&
                                                !targetName.includes(searchTerm) &&
                                                !relType.includes(searchTerm)
                                            ) {
                                                return null;
                                            }

                                            return (
                                                <tr key={`${obj.prefix}-${i}`}>
                                                    <td>{sourceName}</td>
                                                    <td>{relType}</td>
                                                    <td>{targetName} {rel['sub-target'] ? `(${rel['sub-target']})` : ''}</td>
                                                    <td>
                                                        <span
                                                            className="material-icons add-btn"
                                                            style={{ cursor: 'pointer', color: '#4CAF50' }}
                                                            onClick={() => this.handleAddRelationship(sourceName, relType, targetName, rel['sub-target'])}
                                                            title="Add to Graph"
                                                        >
                                                            add_circle
                                                        </span>
                                                    </td>
                                                </tr>
                                            );
                                        });
                                    }
                                    return null;
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </Panel>
        );
    }
}
