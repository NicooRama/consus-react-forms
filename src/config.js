import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.js';

export const ConsusFormConfig = {
    classes: {
        field: 'form-control',
        group: 'form-group',
        tooltip: 'form-tooltip',
    },
    colors: {
        tooltip: '#ec2900',
    },
    typeahead: {
        emptyLabel: "No hay opciones",
        placeholder: "Seleccione una opción",
        labelKey: 'name'
    }
};

export const classes = ConsusFormConfig.classes;
export const colors = ConsusFormConfig.colors;
