import React  from "react";
import './Education.css';

const Education = ()=>{

    const EducationDetails=[{
        "education":"10th",
        "year":2020,
        "score":'56',
        'institute':'Prakrithi vidyalaya Thyvanage',
    },
    {
        "education":"12th",
        "year":2022,
        "score":'76',
        'institute':'RG institute of commerce and management',
    },
    {
        "education":"BCA",
        "year":2025,
        "score":'34',
        'institute':'RG institute of commerce and management',
    }
]

    return (
        <div className="paremt-dev">
            {EducationDetails.map((value , ind)=>(
                    <div className="EduDivs" key={ind}>
                        <div className="div1">Institute : {value.institute}</div>
                        <div className="div2">Education : {value.education}</div>
                        <div className="div3">Year of Graduation : {value.year}</div>
                        <div className="div4">Score :{value.score}</div>
                    </div>
            ))}
        </div>
    )
}

export default Education